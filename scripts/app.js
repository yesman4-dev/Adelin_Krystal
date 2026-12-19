(() => {
  'use strict';
  class InvitationApp {
    constructor(event) { this.event = event; this.audio = document.querySelector('#event-audio'); }
    init() { this.opening(); this.attendance(); this.music(); this.countdown(); this.calendar(); this.photos(); this.location(); }
    opening() {
      const button = document.querySelector('#open-invitation');
      button.addEventListener('click', () => {
        document.querySelector('#envelope').classList.add('animated');
        this.audio.play().catch(() => {});
        setTimeout(() => { document.querySelector('#opening').classList.add('opened'); document.body.classList.remove('locked'); document.querySelector('.monogram').focus(); }, 1000);
      }, { once: true });
    }
    music() {
      const toggle = document.querySelector('#music-toggle');
      const record = document.querySelector('#record');
      const progress = document.querySelector('#audio-progress');
      const current = document.querySelector('#current-time');
      const duration = document.querySelector('#duration');
      const format = time => Number.isFinite(time) ? `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2,'0')}` : '0:00';
      toggle.addEventListener('click', () => this.audio.paused ? this.audio.play().catch(() => {}) : this.audio.pause());
      this.audio.addEventListener('play', () => { record.classList.add('playing'); toggle.setAttribute('aria-label','Pausar música'); toggle.textContent='Ⅱ'; });
      this.audio.addEventListener('pause', () => { record.classList.remove('playing'); toggle.setAttribute('aria-label','Reproducir música'); toggle.textContent='♫'; });
      this.audio.addEventListener('loadedmetadata', () => duration.textContent = format(this.audio.duration));
      this.audio.addEventListener('timeupdate', () => { current.textContent = format(this.audio.currentTime); progress.value = this.audio.duration ? this.audio.currentTime / this.audio.duration * 100 : 0; });
      progress.addEventListener('input', () => { if (Number.isFinite(this.audio.duration)) this.audio.currentTime = progress.value / 100 * this.audio.duration; });
    }
    countdown() {
      const update = () => {
        let remaining = Math.max(0, this.event.dateTime.getTime() - Date.now());
        const days = Math.floor(remaining / 86400000); remaining %= 86400000;
        const hours = Math.floor(remaining / 3600000); remaining %= 3600000;
        const minutes = Math.floor(remaining / 60000); const seconds = Math.floor(remaining % 60000 / 1000);
        Object.entries({days,hours,minutes,seconds}).forEach(([id,value]) => document.getElementById(id).textContent = String(value).padStart(2,'0'));
        if (this.event.dateTime.getTime() <= Date.now()) document.querySelector('#countdown-finished').hidden = false;
      };
      update(); setInterval(update,1000);
    }
    calendar() {
      document.querySelector('#add-calendar').addEventListener('click', () => {
        const stamp = date => date.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
        const end = new Date(this.event.dateTime.getTime() + this.event.durationHours * 3600000);
        const lines = ['BEGIN:VCALENDAR','VERSION:2.0','BEGIN:VEVENT',`UID:adelin-17-${stamp(this.event.dateTime)}@invitacion`,`DTSTAMP:${stamp(new Date())}`,`DTSTART:${stamp(this.event.dateTime)}`,`DTEND:${stamp(end)}`,`SUMMARY:17 años de ${this.event.name}`,`LOCATION:${this.event.venue}`,'END:VEVENT','END:VCALENDAR'];
        const url = URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'}));
        const link = document.createElement('a'); link.href=url; link.download='17-anos-adelin.ics'; link.click(); setTimeout(() => URL.revokeObjectURL(url),1000);
      });
    }
    photos() {
      const items = this.event.portraitPhotos;
      const container = document.querySelector('#portrait-gallery');
      const pagination = document.querySelector('#portrait-pagination');
      let page = 0;
      const render = () => {
        container.replaceChildren();
        items.slice(page*2,page*2+2).forEach(item => { const button=document.createElement('button'); button.type='button'; button.setAttribute('aria-label',`Ver foto: ${item.caption}`); const img=document.createElement('img'); img.src=item.src; img.alt=item.alt; img.loading='lazy'; button.append(img); button.addEventListener('click',() => window.open(item.src,'_blank','noopener')); container.append(button); });
        pagination.replaceChildren();
        if (items.length > 2) for(let i=0;i<Math.ceil(items.length/2);i++){const button=document.createElement('button');button.type='button';button.textContent=String(i+1);button.setAttribute('aria-label',`Página ${i+1}`);button.addEventListener('click',()=>{page=i;render()});pagination.append(button)}
      }; render();
    }
    attendance() {
      const requested = new URLSearchParams(window.location.search).get('cupos');
      const partySize = this.event.attendance.allowedPartySizes.find(size => String(size) === requested);
      let message = this.event.attendance.message;
      if (partySize) {
        const personLabel = partySize === 1 ? 'persona' : 'personas';
        for (const id of ['admission-opening', 'admission-rsvp']) {
          const element = document.getElementById(id);
          if (!element) continue;
          const number = document.createElement('span');
          number.className = 'admission-number';
          number.textContent = String(partySize);
          element.replaceChildren(
            document.createTextNode('Con mucho cariño hemos reservado un lugar en su honor, admisión válida para '),
            number,
            document.createTextNode(` ${personLabel}.`)
          );
          element.hidden = false;
        }
        message = `${message}\n\nMi invitación es válida para ${partySize} ${personLabel}.`;
      }
      document.querySelector('#attendance-link').href = `https://wa.me/${this.event.attendance.phone}?text=${encodeURIComponent(message)}`;
    }
    location() {
      const { latitude, longitude } = this.event.location;
      const delta = 0.009;
      const bbox = [longitude - delta, latitude - delta, longitude + delta, latitude + delta].join(',');
      document.querySelector('#location-map').src = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${latitude}%2C${longitude}`;
      document.querySelector('#location-link').href = `https://www.google.com/maps/dir/?api=1&destination=${latitude}%2C${longitude}`;
      document.querySelector('#location-coordinates').textContent = `${latitude}, ${longitude}`;
    }
  }
  document.addEventListener('DOMContentLoaded', () => new InvitationApp(window.EVENT_DATA).init());
})();
