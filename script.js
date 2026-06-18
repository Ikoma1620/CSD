const RELEASE_DATE = new Date('2026-06-11T00:00:00');

    function pad(n) {
      return String(n).padStart(2, '0');
    }

    function update() {
      const now = new Date();

      // 現在日時 - 112日 = 上映開始日
      const startDate = new Date(now);
      startDate.setDate(startDate.getDate() - 112);

      const y = startDate.getFullYear();
      const m = startDate.getMonth() + 1;
      const d = startDate.getDate();
      document.getElementById('start-date').textContent =
        y + '年' + m + '月' + d + '日';

      // 現在時刻
      document.getElementById('current-time').textContent =
        pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds());

      // 公開日（2026-06-12）からの経過日数
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const release = new Date(RELEASE_DATE.getFullYear(), RELEASE_DATE.getMonth(), RELEASE_DATE.getDate());
      const diffDays = Math.floor((today - release) / (1000 * 60 * 60 * 24));
      document.getElementById('days-count').textContent = diffDays >= 0 ? diffDays : 0;
    }

    update();
    setInterval(update, 1000);