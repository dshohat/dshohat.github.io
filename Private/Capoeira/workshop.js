class WorkshopReader {
    constructor() {
        this.chapters = [];
        this.selectedId = 's0';
        this.query = '';
        this.kind = 'all';
        this.savedOnly = false;
        this.speaker = 'all';
        this.audio = document.getElementById('workshop-audio');
        this.pendingSeek = null;
        this.playbackRequest = 0;
        this.playingChapter = null;
        this.storageKey = 'capoeira-raphael-2026-12-08-bookmarks';
        this.saved = new Set();
        try {
            const stored = JSON.parse(localStorage.getItem(this.storageKey) || '[]');
            if (Array.isArray(stored)) this.saved = new Set(stored.filter(id => /^s\d+$/.test(id)));
        } catch {}
        this.initialize();
    }

    static seconds(time) {
        return time.trim().split(':').reduce((total, value) => total * 60 + Number(value), 0);
    }

    static time(seconds) {
        const whole = Math.max(0, Math.floor(seconds));
        const hours = Math.floor(whole / 3600);
        const minutes = Math.floor(whole % 3600 / 60);
        return `${hours ? `${hours}:` : ''}${String(minutes).padStart(2, '0')}:${String(whole % 60).padStart(2, '0')}`;
    }

    static normalize(text) {
        return text.normalize('NFD').replace(/[\u0300-\u036f\u0591-\u05c7]/g, '').toLocaleLowerCase();
    }

    async initialize() {
        try {
            const response = await fetch('transcript.html');
            if (!response.ok) throw new Error(`Transcript: ${response.status}`);
            const source = new DOMParser().parseFromString(await response.text(), 'text/html');
            this.chapters = [...source.querySelectorAll('.sec')].map(section => {
                const heading = section.querySelector('h2');
                const title = [...heading.childNodes].filter(node => node.nodeType === Node.TEXT_NODE)
                    .map(node => node.textContent).join('').trim();
                const range = section.querySelector('.range').textContent;
                const lines = [...section.querySelectorAll('.line')].map(line => ({
                    time: line.querySelector('.time').textContent,
                    seconds: WorkshopReader.seconds(line.querySelector('.time').textContent),
                    speaker: [...line.classList].find(name => name !== 'line'),
                    name: line.querySelector('.spk').textContent,
                    language: line.querySelector('.lang').textContent,
                    original: line.querySelector('.orig').cloneNode(true),
                    translation: line.querySelector('.tr')?.cloneNode(true),
                    text: line.querySelector('.body').textContent
                }));
                return {
                    id: section.id, title, range,
                    start: WorkshopReader.seconds(range.split('–')[0]),
                    kind: section.classList.contains('music') ? 'music' : 'talk',
                    lines,
                    text: WorkshopReader.normalize(`${title} ${lines.map(line => line.text).join(' ')}`)
                };
            });
            if (this.chapters.length !== 23 || this.chapters.some(chapter => !Number.isFinite(chapter.start))) {
                throw new Error('Unexpected transcript structure');
            }
            this.chapters.forEach((chapter, index) => {
                chapter.end = this.chapters[index + 1]?.start ?? 4462;
            });
            document.getElementById('source-notes').textContent = source.querySelector('.note').textContent.trim();
            this.bindEvents();
            this.renderTimeline();
            this.readHash();
            document.getElementById('reader-controls').hidden = false;
            document.getElementById('loading').hidden = true;
            document.getElementById('reader').hidden = false;
        } catch (error) {
            document.getElementById('loading').textContent = 'לא ניתן לטעון את התמלול. אפשר לרענן את הדף או לפתוח את התמלול המקורי בקישור למטה.';
            console.error(error);
        }
    }

    bindEvents() {
        if (matchMedia('(max-width: 768px)').matches) {
            document.querySelector('.chapters-disclosure').open = false;
        }
        document.getElementById('search').addEventListener('input', event => {
            this.query = WorkshopReader.normalize(event.target.value.trim());
            this.renderList();
            this.renderChapter();
        });
        document.querySelectorAll('[name="kind"]').forEach(input => {
            input.addEventListener('change', () => {
                this.kind = input.value;
                this.renderList();
            });
        });
        document.getElementById('saved-only').addEventListener('change', event => {
            this.savedOnly = event.target.checked;
            this.renderList();
        });
        document.getElementById('speaker').addEventListener('change', event => {
            this.speaker = event.target.value;
            this.renderList();
            this.renderChapter();
        });
        document.getElementById('language').addEventListener('change', event => {
            document.getElementById('transcript').dataset.language = event.target.value;
        });
        document.getElementById('bookmark').addEventListener('click', () => this.toggleBookmark());
        document.getElementById('previous').addEventListener('click', () => this.step(-1));
        document.getElementById('next').addEventListener('click', () => this.step(1));
        document.getElementById('copy-link').addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(location.href);
                this.announce('הקישור לפרק הועתק');
            } catch {
                this.announce('לא ניתן להעתיק אוטומטית. כתובת הפרק מופיעה בשורת הכתובת.');
            }
        });
        document.getElementById('chapter-start').addEventListener('click', () => this.toggleChapterPlayback());
        this.audio.addEventListener('timeupdate', () => this.syncAudio());
        this.audio.addEventListener('play', () => this.updateChapterPlayback());
        this.audio.addEventListener('pause', () => {
            if (!this.audio.paused) return;
            this.pendingSeek = null;
            document.getElementById('audio-status').textContent = '';
            this.updateChapterPlayback();
        });
        this.audio.addEventListener('ended', () => {
            this.playingChapter = null;
            this.updateChapterPlayback();
        });
        this.audio.addEventListener('seeking', () => {
            if (this.pendingSeek !== null || !this.playingChapter) return;
            if (this.audio.currentTime < this.playingChapter.start || this.audio.currentTime >= this.playingChapter.end) {
                this.playingChapter = null;
                this.updateChapterPlayback();
            }
        });
        this.audio.addEventListener('error', () => {
            this.pendingSeek = null;
            this.playingChapter = null;
            this.updateChapterPlayback();
            document.getElementById('audio-status').textContent = 'לא ניתן לטעון את ההקלטה כרגע. בדקו את החיבור ונסו שוב.';
        });
        this.audio.addEventListener('playing', () => {
            document.getElementById('audio-status').textContent = '';
        });
        this.audio.addEventListener('loadedmetadata', () => {
            if (this.pendingSeek !== null) {
                this.audio.currentTime = Math.min(this.pendingSeek, this.audio.duration);
                this.pendingSeek = null;
            }
        });
        window.addEventListener('hashchange', () => this.readHash());
    }

    get chapter() {
        return this.chapters.find(chapter => chapter.id === this.selectedId);
    }

    readHash() {
        const id = location.hash.slice(1);
        this.select(this.chapters.some(chapter => chapter.id === id) ? id : 's0', false);
    }

    select(id, updateHash = true, focus = false) {
        this.selectedId = id;
        if (updateHash) history.replaceState(null, '', `#${id}`);
        this.renderList();
        this.renderChapter();
        document.querySelectorAll('.timeline-segment').forEach(button => {
            button.setAttribute('aria-pressed', String(button.dataset.id === id));
        });
        if (focus) {
            if (matchMedia('(max-width: 768px)').matches) {
                document.querySelector('.chapters-disclosure').open = false;
            }
            const heading = document.getElementById('chapter-title');
            heading.focus({ preventScroll: true });
            heading.scrollIntoView({ block: 'start', behavior: 'auto' });
        }
    }

    matches(chapter) {
        const speakerMatches = this.speaker === 'all' || chapter.lines.some(line => line.speaker === this.speaker);
        const queryMatches = !this.query || chapter.text.includes(this.query);
        return speakerMatches && queryMatches && (this.kind === 'all' || this.kind === chapter.kind)
            && (!this.savedOnly || this.saved.has(chapter.id));
    }

    renderList() {
        const list = document.getElementById('chapter-list');
        list.replaceChildren();
        const matches = this.chapters.filter(chapter => this.matches(chapter));
        document.getElementById('result-count').textContent = `${matches.length} / ${this.chapters.length} פרקים`;
        document.getElementById('empty-list').hidden = matches.length > 0;
        matches.forEach(chapter => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = `chapter-link ${chapter.kind}`;
            button.setAttribute('aria-current', chapter.id === this.selectedId ? 'true' : 'false');
            const time = document.createElement('span');
            time.className = 'chapter-time';
            time.textContent = WorkshopReader.time(chapter.start);
            const title = document.createElement('span');
            title.textContent = chapter.title;
            button.append(time, title);
            if (this.saved.has(chapter.id)) {
                const saved = document.createElement('span');
                saved.className = 'saved-indicator';
                saved.textContent = '★';
                saved.setAttribute('aria-label', 'שמור');
                button.append(saved);
            }
            button.addEventListener('click', () => this.select(chapter.id, true, matchMedia('(max-width: 768px)').matches));
            list.append(button);
        });
    }

    renderTimeline() {
        const timeline = document.getElementById('timeline');
        this.chapters.forEach((chapter, index) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = `timeline-segment ${chapter.kind}`;
            button.dataset.id = chapter.id;
            button.style.flexGrow = chapter.end - chapter.start;
            button.title = `${WorkshopReader.time(chapter.start)} · ${chapter.title}`;
            button.setAttribute('aria-label', button.title);
            button.textContent = index + 1;
            button.addEventListener('click', () => this.select(chapter.id));
            timeline.append(button);
        });
    }

    renderChapter() {
        const chapter = this.chapter;
        const index = this.chapters.indexOf(chapter);
        document.getElementById('chapter-title').textContent = chapter.title;
        document.getElementById('chapter-number').textContent = `פרק ${String(index + 1).padStart(2, '0')} / 23`;
        const badge = document.getElementById('chapter-kind');
        badge.textContent = chapter.kind === 'music' ? 'נגינה ושירה' : 'הסבר ושיחה';
        badge.className = `kind-badge ${chapter.kind}`;
        document.getElementById('chapter-range').textContent = chapter.range;
        document.getElementById('previous').disabled = index === 0;
        document.getElementById('next').disabled = index === this.chapters.length - 1;
        this.updateBookmark();
        this.updateChapterPlayback();
        const transcript = document.getElementById('transcript');
        transcript.replaceChildren();
        const lines = chapter.lines.filter(line => this.speaker === 'all' || line.speaker === this.speaker);
        lines.forEach(line => {
            const row = document.createElement('article');
            row.className = `transcript-line ${line.speaker}`;
            row.dataset.seconds = line.seconds;
            const meta = document.createElement('div');
            meta.className = 'line-meta';
            const time = document.createElement('button');
            time.type = 'button';
            time.className = 'line-time';
            time.textContent = line.time;
            time.title = 'ניגון מהזמן הזה בהקלטה';
            time.setAttribute('aria-label', `ניגון מ-${line.time}`);
            time.addEventListener('click', () => this.seek(line.seconds));
            const name = document.createElement('span');
            name.className = 'speaker-name';
            name.textContent = line.name;
            const language = document.createElement('span');
            language.className = 'line-language';
            language.textContent = line.language;
            meta.append(time, name, language);
            const body = document.createElement('div');
            body.className = 'line-body';
            const original = line.original.cloneNode(true);
            if (line.translation) original.classList.add('has-translation');
            body.append(original);
            if (line.translation) body.append(line.translation.cloneNode(true));
            if (this.query && WorkshopReader.normalize(line.text).includes(this.query)) {
                row.classList.add('search-match');
            }
            row.append(meta, body);
            transcript.append(row);
        });
        const music = document.getElementById('music-section');
        music.hidden = chapter.kind !== 'music';
        document.getElementById('empty-transcript').hidden = lines.length > 0 || chapter.kind === 'music';
        document.getElementById('chapter-filter-note').hidden = this.matches(chapter);
        this.syncAudio(false);
    }

    updateBookmark() {
        const saved = this.saved.has(this.selectedId);
        const button = document.getElementById('bookmark');
        button.setAttribute('aria-pressed', String(saved));
        button.setAttribute('aria-label', saved ? 'הסרת הפרק מהשמורים' : 'שמירת הפרק');
        button.title = button.getAttribute('aria-label');
    }

    toggleBookmark() {
        if (this.saved.has(this.selectedId)) this.saved.delete(this.selectedId);
        else this.saved.add(this.selectedId);
        try {
            localStorage.setItem(this.storageKey, JSON.stringify([...this.saved]));
            this.announce(this.saved.has(this.selectedId) ? 'הפרק נשמר במכשיר הזה' : 'הפרק הוסר מהשמורים');
        } catch {
            this.announce('השמירה זמינה רק עד סגירת הדף; אחסון מקומי חסום בדפדפן.');
        }
        this.updateBookmark();
        this.renderList();
    }

    step(offset) {
        const next = this.chapters[this.chapters.indexOf(this.chapter) + offset];
        if (next) this.select(next.id, true, true);
    }

    toggleChapterPlayback() {
        const isCurrentChapter = this.playingChapter?.id === this.selectedId;
        if (isCurrentChapter && (!this.audio.paused || this.pendingSeek !== null)) {
            this.playbackRequest += 1;
            this.pendingSeek = null;
            this.audio.pause();
            document.getElementById('audio-status').textContent = '';
            this.updateChapterPlayback();
            return;
        }
        const canResume = isCurrentChapter && this.audio.readyState
            && this.audio.currentTime >= this.chapter.start && this.audio.currentTime < this.chapter.end;
        this.seek(canResume ? this.audio.currentTime : this.chapter.start);
    }

    updateChapterPlayback() {
        const isCurrentChapter = this.playingChapter?.id === this.selectedId;
        const isPlaying = isCurrentChapter && (!this.audio.paused || this.pendingSeek !== null);
        const label = isPlaying ? 'השהיית הפרק' : isCurrentChapter ? 'המשך הפרק' : 'ניגון הפרק';
        const button = document.getElementById('chapter-start');
        button.querySelector('span').textContent = label;
        button.querySelector('use').setAttribute('href', `../../icons.svg#${isPlaying ? 'pause' : 'play'}`);
        button.title = label;
        button.setAttribute('aria-label', label);
    }

    async seek(seconds) {
        const request = ++this.playbackRequest;
        this.playingChapter = this.chapter;
        document.querySelector('.recording-panel').open = true;
        this.pendingSeek = seconds;
        this.updateChapterPlayback();
        document.getElementById('audio-status').textContent = 'טוען את ההקלטה…';
        if (this.audio.error) this.audio.load();
        if (this.audio.readyState) {
            this.audio.currentTime = Math.min(seconds, this.audio.duration);
            this.pendingSeek = null;
        }
        try {
            await this.audio.play();
            if (request === this.playbackRequest) document.getElementById('audio-status').textContent = '';
        } catch (error) {
            if (request !== this.playbackRequest) return;
            this.pendingSeek = null;
            if (error.name !== 'AbortError') this.playingChapter = null;
            this.updateChapterPlayback();
            document.getElementById('audio-status').textContent = error.name === 'AbortError' ? ''
                : 'הניגון לא התחיל. אפשר לנסות שוב בנגן.';
        }
    }

    syncAudio(allowFollow = true) {
        if (!this.audio.readyState || this.pendingSeek !== null) return;
        const time = this.audio.currentTime;
        if (this.playingChapter && time >= this.playingChapter.end) {
            const finishedChapter = this.playingChapter;
            this.playingChapter = null;
            this.playbackRequest += 1;
            this.audio.pause();
            this.audio.currentTime = finishedChapter.end;
            this.updateChapterPlayback();
            document.getElementById('now-playing').textContent = `הפרק הסתיים: ${finishedChapter.title}`;
            document.querySelectorAll('.is-playing').forEach(line => line.classList.remove('is-playing'));
            return;
        }
        if (this.audio.paused) return;
        const playing = this.chapters.find(chapter => time >= chapter.start && time < chapter.end) || this.chapters.at(-1);
        document.getElementById('now-playing').textContent = `כעת: ${WorkshopReader.time(time)} · ${playing.title}`;
        document.getElementById('now-playing').hidden = false;
        if (allowFollow && document.getElementById('follow-audio').checked && playing.id !== this.selectedId) {
            this.select(playing.id);
            return;
        }
        const lines = [...document.querySelectorAll('.transcript-line')];
        const active = time >= this.chapter.start && time < this.chapter.end
            ? lines.findLast(line => Number(line.dataset.seconds) <= time) : null;
        lines.forEach(line => line.classList.toggle('is-playing', line === active));
    }

    announce(message) {
        document.getElementById('status').textContent = message;
    }
}

new WorkshopReader();