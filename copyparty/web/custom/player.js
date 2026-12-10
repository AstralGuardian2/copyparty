/* copyparty custom player: loaded via --js-browser=/.cpr/w/custom/player.js */
/* ===== npui: fullscreen player (new) ===== */
var npui = (function () {
	var r = {}, st = {
		speed: 1, mode: 'list', muted: false,
		timerEnd: 0, timerWait: false, timerExpired: false, timerTrack: false,
		tid: null, curKey: '', rst: 0, explicit: false,
		posLast: 0, preSig: '', preloaded: '', fpreloaded: '',
		drag: false, dragPos: 0, lastMs: 0, wurl: null
	};
	var POSKEY = 'np_pos_v1', POSN = 5;
	var root, sheetwrap, sheet, sheet_title, sheet_list, sheet_back;
	var art, title, sub, kicker, btn_play, btn_mode, btn_speed, btn_timer,
		btn_dl, btn_mute, btn_close, btn_queue, seek, seek_played, seek_buf,
		seek_thumb, wave, tcur, tdur, vol, vol_fill, vol_thumb, speed_v,
		timer_v, sp_back, sp_pop, sp_range, sp_val, sp_one;
	var ico = {
		skip: '<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><g transform="rotate(45 20 20)"><path d="M18.82 33.95A13.5 13.5 0 1 0 6.55 21.68" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M3.06 21.99 7.07 27.66 10.04 21.37z" fill="currentColor"/></g></svg>',
		play: '<svg class="npui_i_play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 5.7c0-.9 1-1.4 1.7-.9l8 5.5c.6.4.6 1.3 0 1.7l-8 5.5c-.7.5-1.7 0-1.7-.9V5.7Z"/></svg>',
		pause: '<svg class="npui_i_pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="7" y="5" width="3.8" height="14" rx="1.7"/><rect x="13.2" y="5" width="3.8" height="14" rx="1.7"/></svg>',
		prev: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5.4" y="5.4" width="2.2" height="13.2" rx="1.1"/><path d="M18.8 6.2v11.6c0 .9-1 1.4-1.7.9l-7-5.2a1.1 1.1 0 0 1 0-1.9l7-5.2c.7-.5 1.7 0 1.7.9Z"/></svg>',
		next: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="16.4" y="5.4" width="2.2" height="13.2" rx="1.1"/><path d="M5.2 6.2v11.6c0 .9 1 1.4 1.7.9l7-5.2a1.1 1.1 0 0 1 0-1.9l-7-5.2c-.7-.5-1.7 0-1.7.9Z"/></svg>',
		repeat: '<svg class="npui_i_repeat" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.4V10a3.6 3.6 0 0 1 3.6-3.6H20"/><path d="m17 3 3 3-3 3"/><path d="M21 12.6V14a3.6 3.6 0 0 1-3.6 3.6H4"/><path d="m7 21-3-3 3-3"/></svg>',
		shuffle: '<svg class="npui_i_shuffle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6.5h3.2c1.2 0 2.3.6 3 1.6l5.2 7.4c.7 1 1.8 1.6 3 1.6H21"/><path d="m18 14 3 3-3 3"/><path d="M3 17.5h3.2c1.2 0 2.3-.6 3-1.6l1.3-1.9"/><path d="M14.1 9.6 15.4 7.7c.7-1 1.8-1.6 3-1.6H21"/><path d="m18 3 3 3-3 3"/></svg>',
		one: '<svg class="npui_i_one" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.4V10a3.6 3.6 0 0 1 3.6-3.6H20"/><path d="m17 3 3 3-3 3"/><path d="M21 12.6V14a3.6 3.6 0 0 1-3.6 3.6H4"/><path d="m7 21-3-3 3-3"/><path d="M11.2 9.2 13 8v6"/></svg>',
		queue: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6.5h10M4 12h10M4 17.5h6.5"/><path d="M17.5 10.5v8.1l4-2.4z" fill="currentColor" stroke="none"/></svg>',
		gauge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.2 17.5a9 9 0 1 1 15.6 0"/><path d="M12 13.5 15.6 9.4"/><circle cx="12" cy="14" r="1.4" fill="currentColor" stroke="none"/></svg>',
		clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="7.4"/><path d="M12 9.4V13l2.4 1.6"/><path d="M9.4 3.4h5.2"/></svg>',
		dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v10"/><path d="m7.8 10.6 4.2 4.2 4.2-4.2"/><path d="M5 19h14"/></svg>',
		speaker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 9.6h3.1L12 6.2v11.6l-4.4-3.4H4.5z"/><path d="M15.4 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.9a7.4 7.4 0 0 1 0 10.2"/></svg>',
		check: '<svg class="npui_check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
		eq: '<span class="npui_eq" aria-hidden="true"><i></i><i></i><i></i></span>'
	};
	var MODELBL = { list: '列表循环', shuffle: '随机播放', one: '单曲循环' };

	function fmt(s) {
		s = Math.max(0, Math.floor(s || 0));
		var h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, ss = s % 60;
		if (h)
			return h + ':' + ('0' + m).slice(-2) + ':' + ('0' + ss).slice(-2);
		return m + ':' + ('0' + ss).slice(-2);
	}
	function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
	function clhas(el, cls) { return !!el && !!el.classList && el.classList.contains(cls); }
	function nameOf(tid) {
		var u = (mp && mp.tracks && mp.tracks[tid]) || '';
		try { u = uricom_dec(u.split('?')[0].split('/').pop()); } catch (ex) { }
		return u || '...';
	}
	function addq0(url, kv) {
		if (!url) return url;
		return url + (url.indexOf('?') < 0 ? '?' : '&') + kv;
	}
	function keyOf(url) {
		return url ? url.split('?')[0] : '';
	}

	function initDom() {
		var h = '';
		h += '<div id="npui" aria-hidden="true">';
		h += '<div id="npui_bg"></div><div id="npui_scrim"></div>';
		h += '<div id="npui_body">';
		h += '<header id="npui_head"><div id="npui_meta"><p id="npui_kicker">播放器</p><h1 id="npui_title">未在播放</h1><p id="npui_sub"></p></div>';
		h += '<button id="npui_close" type="button" aria-label="收起播放器" title="收起播放器">♫</button></header>';
		h += '<div id="npui_artwrap"><div id="npui_art"><span>♫</span></div></div>';
		h += '<div id="npui_tools">';
		h += '<button class="npui_tool" id="npui_speed" type="button" aria-label="播放速度">' + ico.gauge + '<span id="npui_speed_v">1.0×</span></button>';
		h += '<button class="npui_tool" id="npui_timer" type="button" aria-label="定时关闭">' + ico.clock + '<span id="npui_timer_v">定时关闭</span></button>';
		h += '<button class="npui_tool" id="npui_dl" type="button" aria-label="下载当前曲目">' + ico.dl + '<span>下载</span></button>';
		h += '</div>';
		h += '<div id="npui_volrow"><button id="npui_mute" type="button" aria-label="静音">' + ico.speaker + '</button>';
		h += '<div id="npui_vol" role="slider" aria-label="音量" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0"><div id="npui_vol_fill"></div><div id="npui_vol_thumb"></div></div></div>';
		h += '<div id="npui_seekrow">';
		h += '<button class="npui_skip" id="npui_back15" type="button" aria-label="后退 15 秒" title="后退 15 秒">' + ico.skip + '<span>15</span></button>';
		h += '<div id="npui_seekwrap"><div id="npui_seek" role="slider" aria-label="播放进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0">';
		h += '<div id="npui_wave"></div><div id="npui_seek_buf"></div><div id="npui_seek_played"></div><div id="npui_seek_thumb"></div></div>';
		h += '<div id="npui_times"><span id="npui_tcur">0:00</span><span id="npui_tdur">0:00</span></div></div>';
		h += '<button class="npui_skip npui_skip_fwd" id="npui_fwd15" type="button" aria-label="前进 15 秒" title="前进 15 秒">' + ico.skip + '<span>15</span></button>';
		h += '</div>';
		h += '<div id="npui_ctrl">';
		h += '<button class="npui_ctl" id="npui_mode" type="button" data-mode="list" aria-label="播放模式：列表循环" title="播放模式">' + ico.repeat + ico.shuffle + ico.one + '</button>';
		h += '<button class="npui_ctl" id="npui_prev" type="button" aria-label="上一首" title="上一首">' + ico.prev + '</button>';
		h += '<button class="npui_ctl npui_play" id="npui_play" type="button" aria-label="播放">' + ico.play + ico.pause + '</button>';
		h += '<button class="npui_ctl" id="npui_next" type="button" aria-label="下一首" title="下一首">' + ico.next + '</button>';
		h += '<button class="npui_ctl" id="npui_queue" type="button" aria-label="播放列表" title="播放列表">' + ico.queue + '</button>';
		h += '</div></div>';
		h += '<div id="npui_speed_back"></div>';
		h += '<div id="npui_speedpop" role="dialog" aria-label="播放速度">';
		h += '<div class="npui_sp_head"><span>播放速度</span><b id="npui_sp_val">1.0×</b></div>';
		h += '<input id="npui_sp_range" type="range" min="0.1" max="3" step="0.1" value="1" aria-label="播放速度" />';
		h += '<div class="npui_sp_row"><button id="npui_sp_one" type="button">1×</button><span>0.1× – 3.0×</span></div>';
		h += '</div></div>';
		h += '<div id="npui_sheetwrap" aria-hidden="true"><div id="npui_sheet_back"></div><div id="npui_sheet" role="dialog" aria-modal="true"><div class="npui_grab"></div><h3 id="npui_sheet_title"></h3><div id="npui_sheet_list"></div></div></div>';
		var tmp = document.createElement('div');
		tmp.innerHTML = h;
		while (tmp.firstChild)
			document.body.appendChild(tmp.firstChild);
		document.body.appendChild(ebi('npui_speed_back'));
		document.body.appendChild(ebi('npui_speedpop'));

		root = ebi('npui');
		sheetwrap = ebi('npui_sheetwrap');
		sheet = ebi('npui_sheet');
		sheet_back = ebi('npui_sheet_back');
		sheet_title = ebi('npui_sheet_title');
		sheet_list = ebi('npui_sheet_list');
		art = ebi('npui_art');
		title = ebi('npui_title');
		sub = ebi('npui_sub');
		kicker = ebi('npui_kicker');
		btn_play = ebi('npui_play');
		btn_mode = ebi('npui_mode');
		btn_speed = ebi('npui_speed');
		btn_timer = ebi('npui_timer');
		btn_dl = ebi('npui_dl');
		btn_mute = ebi('npui_mute');
		btn_close = ebi('npui_close');
		btn_queue = ebi('npui_queue');
		seek = ebi('npui_seek');
		seek_played = ebi('npui_seek_played');
		seek_buf = ebi('npui_seek_buf');
		seek_thumb = ebi('npui_seek_thumb');
		wave = ebi('npui_wave');
		tcur = ebi('npui_tcur');
		tdur = ebi('npui_tdur');
		vol = ebi('npui_vol');
		vol_fill = ebi('npui_vol_fill');
		vol_thumb = ebi('npui_vol_thumb');
		speed_v = ebi('npui_speed_v');
		timer_v = ebi('npui_timer_v');
		sp_back = ebi('npui_speed_back');
		sp_pop = ebi('npui_speedpop');
		sp_range = ebi('npui_sp_range');
		sp_val = ebi('npui_sp_val');
		sp_one = ebi('npui_sp_one');

		clmod(document.documentElement, 'npui_ios', !!IPHONE);
		bindEvents();
	}

	function bindEvents() {
		btn_close.onclick = function (e) { ev(e); r.close(); };
		btn_play.onclick = function (e) { ev(e); if (mp) playpause(e); };
		ebi('npui_prev').onclick = function (e) { ev(e); if (mp) prev_song(e); };
		ebi('npui_next').onclick = function (e) { ev(e); if (mp) next_song(e); };
		ebi('npui_back15').onclick = function (e) { ev(e); if (mp) seek_au_rel(-15); repaint(); };
		ebi('npui_fwd15').onclick = function (e) { ev(e); if (mp) seek_au_rel(15); repaint(); };
		btn_mode.onclick = function (e) { ev(e); cycleMode(); };
		btn_speed.onclick = function (e) { ev(e); toggleSpeed(); };
		btn_timer.onclick = function (e) { ev(e); openSheet('timer'); };
		btn_dl.onclick = function (e) { ev(e); dl_song(); };
		btn_queue.onclick = function (e) { ev(e); openSheet('queue'); };
		btn_mute.onclick = function (e) { ev(e); toggleMute(); };

		bindRange(seek, function (v) { st.drag = true; st.dragPos = v; repaint(true); }, function (v) {
			st.drag = false;
			var au = mp && mp.au;
			if (au && isNum(au.duration) && au.duration > 0)
				seek_au_sec(v * au.duration);
		});
		bindRange(vol, function (v) {
			if (mp) mp.setvol(v);
			st.muted = false;
			repaint();
		}, null);

		sp_range.oninput = function () { setSpeed(parseFloat(this.value)); };
		sp_one.onclick = function (e) { ev(e); setSpeed(1); };
		sp_back.onclick = function (e) { ev(e); closeSpeed(); };

		sheet_back.onclick = function (e) { ev(e); closeSheet(); };
		sheetwrap.onclick = function (e) { if (e.target == sheetwrap) closeSheet(); };

		document.addEventListener('keydown', function (e) {
			if (e.key != 'Escape' && e.key != 'Esc')
				return;
			if (clhas(sp_pop, 'open')) { closeSpeed(); e.stopImmediatePropagation(); e.preventDefault(); }
			else if (clhas(sheetwrap, 'open')) { closeSheet(); e.stopImmediatePropagation(); e.preventDefault(); }
			else if (r.is_open) { r.close(); e.stopImmediatePropagation(); e.preventDefault(); }
		}, true);

		window.addEventListener('pagehide', function () { saveNow(true); });
		document.addEventListener('visibilitychange', function () {
			if (document.visibilityState == 'hidden') saveNow(true);
		});
	}

	function bindRange(el, onMove, onDone) {
		var drag = false;
		function ratio(e) {
			var rect = el.getBoundingClientRect();
			return clamp01((e.clientX - rect.left) / (rect.width || 1));
		}
		function down(e) {
			if (e.button && e.button != 0) return;
			drag = true;
			try { el.setPointerCapture(e.pointerId); } catch (ex) { }
			onMove(ratio(e));
			e.preventDefault();
		}
		function move(e) { if (drag) onMove(ratio(e)); }
		function up(e) {
			if (!drag) return;
			drag = false;
			try { el.releasePointerCapture(e.pointerId); } catch (ex) { }
			if (onDone) onDone(ratio(e));
		}
		el.addEventListener('pointerdown', down);
		el.addEventListener('pointermove', move);
		el.addEventListener('pointerup', up);
		el.addEventListener('pointercancel', function () { drag = false; });
		el.addEventListener('keydown', function (e) {
			var d = e.key == 'ArrowRight' || e.key == 'ArrowUp' ? 0.02 : e.key == 'ArrowLeft' || e.key == 'ArrowDown' ? -0.02 : 0;
			if (!d) return;
			var cur = parseFloat(el.getAttribute('aria-valuenow')) || 0;
			var v = clamp01(cur / 100 + d);
			if (el == seek) {
				st.drag = true;
				st.dragPos = v;
				repaint(true);
				st.drag = false;
				var au = mp && mp.au;
				if (au && isNum(au.duration) && au.duration > 0)
					seek_au_sec(v * au.duration);
			}
			else onMove(v);
			e.preventDefault();
		});
	}

	function refresh() {
		if (!mp || !mp.au) {
			kicker.textContent = '播放器';
			title.textContent = '未在播放';
			sub.textContent = '点击播放键开始播放当前文件夹';
			art.className = 'npui_art';
			st.tid = null;
			st.curKey = '';
			if (btn_play) btn_play.classList.remove('on');
			repaint();
			return;
		}

		var np = (mpl.np && mpl.np[0]) || {},
			file = np.file || '',
			au = mp.au,
			tid = au.tid,
			fn = file && file != 'nothing' ? file.split('?')[0] : nameOf(tid),
			artist = np.artist || '',
			album = np.album || '',
			meta = artist || album || uricom_dec(get_evpath());

		kicker.textContent = '正在播放';
		title.textContent = fn;
		sub.textContent = meta;
		art.className = 'npui_art npui_art' + (1 + Math.abs(hashTid(tid)) % 3);
		if (btn_play) btn_play.classList.remove('on');
		st.tid = tid;
		repaint();
	}

	function hashTid(tid) {
		var s = String(tid || ''), h = 0;
		for (var a = 0; a < s.length; a++)
			h = ((h << 5) - h + s.charCodeAt(a)) | 0;
		return h;
	}

	function repaint(preview) {
		var au = mp && mp.au;
		if (st.drag) preview = true;
		var dur = au && isNum(au.duration) && isFinite(au.duration) && au.duration > 0 ? au.duration : 0;
		var pos = au && isNum(au.currentTime) ? au.currentTime : 0;
		if (preview && dur > 0) pos = st.dragPos * dur;
		pos = Math.max(0, Math.min(pos, dur || pos));
		if (dur > 0) {
			var pct = (pos / dur) * 100;
			seek_played.style.width = pct + '%';
			seek_thumb.style.left = pct + '%';
			seek.setAttribute('aria-valuenow', Math.round(pct));
		}
		else {
			seek_played.style.width = '0%';
			seek_thumb.style.left = '0%';
			seek.setAttribute('aria-valuenow', 0);
		}
		tcur.textContent = fmt(pos);
		tdur.textContent = fmt(dur);
		var buf = 0;
		if (au && au.buffered && au.buffered.length) {
			for (var a = 0; a < au.buffered.length; a++)
				if (au.buffered.start(a) <= pos && pos <= au.buffered.end(a))
					buf = au.buffered.end(a);
			if (!buf) buf = au.buffered.end(au.buffered.length - 1);
		}
		seek_buf.style.width = dur > 0 ? Math.min(100, (buf / dur) * 100) + '%' : '0%';
		if (au) {
			var playing = !au.paused;
			btn_play.classList.toggle('on', playing);
			btn_play.setAttribute('aria-label', playing ? '暂停' : '播放');
		}
		else {
			btn_play.classList.remove('on');
			btn_play.setAttribute('aria-label', '播放');
		}
		var v = mp ? mp.vol : 1;
		if (st.muted) v = 0;
		vol_fill.style.width = (v * 100) + '%';
		vol_thumb.style.left = (v * 100) + '%';
		vol.setAttribute('aria-valuenow', Math.round(v * 100));
		clmod(btn_mute, 'on', !!st.muted);
		btn_mute.setAttribute('aria-label', st.muted ? '取消静音' : '静音');
		timerLabel();
		spdLabel();
		btn_mode.setAttribute('data-mode', st.mode);
		clmod(btn_mode, 'on', st.mode != 'list');
		btn_mode.setAttribute('aria-label', '播放模式：' + MODELBL[st.mode]);
		if (mpl.os_ctl) {
			try {
				if (au)
					navigator.mediaSession.playbackState = au.paused ? 'paused' : 'playing';
				if (dur > 0 && Date.now() - st.lastMs > 900) {
					st.lastMs = Date.now();
					navigator.mediaSession.setPositionState({
						duration: dur,
						position: Math.min(pos, dur),
						playbackRate: st.speed
					});
				}
			}
			catch (ex) { }
		}
	}

	function spdLabel() {
		var txt = (st.speed % 1 ? st.speed : st.speed.toFixed(1)) + '×';
		speed_v.textContent = txt;
		sp_val.textContent = txt;
		clmod(btn_speed, 'on', st.speed != 1);
	}

	function timerLabel() {
		var txt = '定时关闭', on = false;
		if (st.timerEnd) {
			var rem = (st.timerEnd - Date.now()) / 1000;
			if (rem < 0) rem = 0;
			txt = fmt(rem);
			on = true;
		}
		else if (st.timerExpired) {
			txt = '等待结束';
			on = true;
		}
		else if (st.timerTrack) {
			txt = '本曲后停止';
			on = true;
		}
		timer_v.textContent = txt;
		clmod(btn_timer, 'on', on);
		btn_timer.setAttribute('aria-label', txt == '定时关闭' ? '定时关闭' : '定时关闭，' + txt);
	}

	function tick() {
		if (mp && mp.au) {
			if (mp.au.tid != st.tid)
				refresh();
			preloadNext();
			if (!mp.au.paused && Date.now() - st.posLast > 5000)
				saveNow(false);
		}
		if (st.timerEnd && Date.now() >= st.timerEnd) {
			if (st.timerWait) {
				st.timerEnd = 0;
				st.timerExpired = true;
				toast.inf(5, '定时关闭：倒计时结束，等本曲播完再停');
			}
			else {
				st.timerEnd = 0;
				stopNow('定时关闭：已暂停播放');
			}
			repaint();
		}
		if (r.is_open)
			repaint();
	}

	function stopNow(msg) {
		if (mp && mp.au && !mp.au.paused)
			mp.fade_out();
		else if (mp && mp.au)
			mp.au.pause();
		if (msg)
			toast.inf(5, msg);
	}

	function preloadNext() {
		if (!mp || !mp.au || !mpl.preload || st.mode == 'one' || !mp.order || mp.order.length < 2)
			return;
		var dur = mp.au.duration, pos = mp.au.currentTime;
		if (!isNum(dur) || dur <= 0 || !isNum(pos))
			return;
		var rem = pos > 1 ? dur - pos : 999,
			full = null;
		if (rem < 7 || (!mpl.fullpre && (rem < 40 || (rem < 90 && pos > 10))))
			full = false;
		else if (rem < 60 && mpl.fullpre && st.fpreloaded != mp.au.rsrc)
			full = true;
		if (full === null)
			return;
		var i = mp.order.indexOf(mp.au.tid);
		if (i < 0)
			return;
		var j = (i + 1) % mp.order.length;
		if (j == i)
			return;
		var sig = mp.au.rsrc + (full ? 'f' : 'n');
		if (st.preSig == sig)
			return;
		st.preSig = sig;
		if (full) st.fpreloaded = mp.au.rsrc;
		else st.preloaded = mp.au.rsrc;
		try { mp.preload(mp.tracks[mp.order[j]], full); }
		catch (ex) { }
	}

	function track(tid, url, seek) {
		if (!url) return;
		st.curKey = keyOf(url);
		st.tid = tid;
		st.preSig = '';
		st.preloaded = st.fpreloaded = '';
		st.explicit = isNum(seek) && seek > 0;
		st.rst = st.explicit ? 0 : posGet(st.curKey);
		st.posLast = 0;
		applySpeed();
		loadwave(url);
		if (mp && mp.au && mp.au.readyState >= 1)
			meta(mp.au);
		refresh();
	}

	function meta(au) {
		if (!au || au !== mp.au || !st.rst)
			return;
		var dur = au.duration, pos = st.rst;
		st.rst = 0;
		if (isNum(dur) && dur > 0 && pos >= 5 && pos + 10 < dur)
			try { au.currentTime = pos; } catch (ex) { }
		repaint();
	}

	function onpause(e) {
		var au = e && e.target ? e.target : (mp && mp.au);
		if (au && au.osrc)
			saveFor(au.osrc, au.currentTime, au.duration, true);
		if (r.is_open) repaint();
	}
	function onplaying() { if (r.is_open) repaint(); }
	function onprogress() { if (r.is_open) repaint(); }
	function beforePlay() {
		if (mp && mp.au && mp.au.osrc)
			saveFor(mp.au.osrc, mp.au.currentTime, mp.au.duration, true);
	}

	function posGet(url) {
		var key = keyOf(url);
		if (!key) return 0;
		var d = jread(POSKEY, {});
		if (!d || !d[key] || !isNum(d[key][0]))
			return 0;
		return d[key][0];
	}

	function saveFor(url, pos, dur, force) {
		var key = keyOf(url);
		if (!key) return;
		var now = Date.now();
		if (!force && now - st.posLast < 5000) return;
		st.posLast = now;
		var d = jread(POSKEY, {});
		if (!d || typeof d != 'object') d = {};
		if (!isNum(pos) || !isNum(dur) || dur <= 0 || pos < 5 || dur - pos < 10)
			delete d[key];
		else
			d[key] = [Math.round(pos), now];
		var ks = Object.keys(d);
		if (ks.length > POSN) {
			ks.sort(function (a, b) { return d[b][1] - d[a][1]; });
			for (var a = POSN; a < ks.length; a++)
				delete d[ks[a]];
		}
		jwrite(POSKEY, d);
	}

	function delPos(url) {
		var key = keyOf(url);
		if (!key) return;
		var d = jread(POSKEY, {});
		if (d && d[key]) {
			delete d[key];
			jwrite(POSKEY, d);
		}
	}

	function saveNow(force) {
		if (mp && mp.au && mp.au.osrc)
			saveFor(mp.au.osrc, mp.au.currentTime, mp.au.duration, force);
	}

	function onEnded() {
		if (mp && mp.au && mp.au.osrc)
			delPos(mp.au.osrc);
		if (st.timerTrack) {
			st.timerTrack = false;
			toast.inf(5, '定时关闭：本曲播完，已暂停');
			repaint();
			return true;
		}
		if (st.timerExpired) {
			st.timerExpired = false;
			toast.inf(5, '定时关闭：本曲播完，已暂停');
			repaint();
			return true;
		}
		return false;
	}

	function loadwave(url) {
		if (!mpl.waves || !url) { unwave(); return; }
		var clean = url.replace(/[?&]th=[^&]*/g, '');
		if (/[?&]$/.test(clean)) clean = clean.slice(0, -1);
		var wu = addq0(clean, 'th=p');
		st.wurl = wu;
		var img = new Image();
		img.onload = function () {
			if (st.wurl != wu) return;
			wave.style.backgroundImage = 'url("' + wu + '")';
		};
		img.onerror = function () {
			if (st.wurl == wu) unwave();
		};
		img.src = wu;
	}
	function unwave() {
		st.wurl = null;
		if (wave) wave.style.backgroundImage = '';
	}

	function applySpeed() {
		if (!mp) return;
		if (mp.au) mp.au.playbackRate = st.speed;
		if (mp.au2) mp.au2.playbackRate = st.speed;
	}
	function setSpeed(v) {
		st.speed = Math.max(0.1, Math.min(3, Math.round(v * 10) / 10));
		applySpeed();
		sp_range.value = st.speed;
		spdLabel();
		repaint();
	}
	function toggleSpeed() {
		if (clhas(sp_pop, 'open')) { closeSpeed(); return; }
		sp_range.value = st.speed;
		spdLabel();
		clmod(sp_back, 'open', 1);
		clmod(sp_pop, 'open', 1);
	}
	function closeSpeed() {
		if (!sp_pop) return;
		clmod(sp_back, 'open', 0);
		clmod(sp_pop, 'open', 0);
	}

	function toggleMute() {
		st.muted = !st.muted;
		if (mp && mp.au) {
			if (st.muted) mp.au.volume = 0;
			else mp.au.volume = mp.expvol(mp.vol);
		}
		repaint();
	}

	function cycleMode() {
		var modes = ['list', 'shuffle', 'one'];
		var i = modes.indexOf(st.mode);
		setMode(modes[(i + 1) % modes.length]);
	}

	function setMode(mode) {
		if (mode == st.mode) return;
		if (st.mode == 'shuffle')
			restoreOrder();
		if (mode == 'shuffle')
			shuffleOrder();
		st.mode = mode;
		if (mp && mp.au)
			mp.au.loop = false;
		refresh();
		toast.inf(3, '播放模式：' + MODELBL[mode]);
	}

	function shuffleOrder() {
		if (!mp || !mp.order || mp.order.length < 2 || st.shuffled)
			return;
		st.order0 = mp.order.slice();
		for (var a = mp.order.length - 1; a > 0; a--) {
			var b = Math.floor(Math.random() * (a + 1)),
				c = mp.order[a];
			mp.order[a] = mp.order[b];
			mp.order[b] = c;
		}
		st.shuffled = true;
	}
	function restoreOrder() {
		if (!st.shuffled) return;
		if (st.order0 && mp)
			mp.order = st.order0.slice();
		st.shuffled = false;
		st.order0 = null;
	}
	function newOrder() {
		st.shuffled = false;
		st.order0 = null;
		if (st.mode == 'shuffle')
			shuffleOrder();
	}

	function openSheet(kind) {
		sheet_list.innerHTML = '';
		sheet_title.textContent = kind == 'timer' ? '定时关闭' : '当前播放列表';
		sheetwrap.setAttribute('aria-hidden', 'false');
		clmod(sheetwrap, 'open', 1);
		if (kind == 'queue')
			buildQueue();
		else
			buildTimer();
	}

	function closeSheet() {
		if (!sheetwrap) return;
		clmod(sheetwrap, 'open', 0);
		sheetwrap.setAttribute('aria-hidden', 'true');
	}

	function addItem(label, on, fn) {
		var b = document.createElement('button');
		b.type = 'button';
		b.className = 'npui_item' + (on ? ' on' : '');
		b.innerHTML = '<b>' + label + '</b>';
		b.onclick = fn;
		sheet_list.appendChild(b);
		return b;
	}

	function buildQueue() {
		var np = mpl.np && mpl.np[0] || {},
			cur = mp && mp.au ? mp.au.tid : null,
			order = (mp && mp.order) || [];
		if (!order.length) {
			addItem('当前文件夹没有音频', false, function () { });
			return;
		}
		for (var a = 0; a < order.length; a++) {
			var tid = order[a],
				b = document.createElement('button'),
				cur0 = tid == cur,
				eq = document.createElement('span');
			b.type = 'button';
			b.className = 'npui_item' + (cur0 ? ' on' : '');
			eq.className = 'npui_qi';
			eq.innerHTML = cur0 ? ico.eq : '<span class="npui_qn">' + (a + 1) + '</span>';
			b.appendChild(eq);
			var t = document.createElement('b');
			t.textContent = nameOf(tid);
			b.appendChild(t);
			(function (tid, bb) {
				bb.onclick = function () {
					closeSheet();
					play(tid, true);
				};
			})(tid, b);
			sheet_list.appendChild(b);
		}
	}

	function buildTimer() {
		var min = [10, 20, 30, 60];
		if (st.timerEnd || st.timerExpired || st.timerTrack)
			addItem('关闭定时', false, function () { cancelTimer(); });
		for (var a = 0; a < min.length; a++)
			(function (v) {
				addItem(v + ' 分钟', false, function () { setTimer(v); });
			})(min[a]);

		var row = document.createElement('div');
		row.className = 'npui_custom';
		row.innerHTML = '<input id="npui_tmin" type="number" inputmode="numeric" min="1" max="1440" placeholder="分钟" aria-label="自定义分钟数" /><button id="npui_tset" type="button" class="npui_set">设置</button>';
		sheet_list.appendChild(row);
		var inp = ebi('npui_tmin'), btn = ebi('npui_tset');
		function apply() {
			var v = parseInt(inp.value, 10);
			if (!v || v < 1 || v > 1440) {
				toast.warn(3, '请输入 1–1440 分钟');
				return;
			}
			setTimer(v);
		}
		btn.onclick = apply;
		inp.onkeydown = function (e) {
			if (e.key == 'Enter') { e.preventDefault(); apply(); }
		};

		var sw = document.createElement('button');
		sw.type = 'button';
		sw.className = 'npui_item npui_switch' + (st.timerWait ? ' on' : '');
		sw.innerHTML = '<span class="npui_swbox">' + (st.timerWait ? ico.check : '') + '</span><b>播完整首再停止</b>';
		sw.onclick = function () {
			st.timerWait = !st.timerWait;
			clmod(sw, 'on', st.timerWait);
			sw.querySelector('.npui_swbox').innerHTML = st.timerWait ? ico.check : '';
			if (st.timerExpired && !st.timerWait)
				stopNow('定时关闭：已暂停播放');
		};
		sheet_list.appendChild(sw);
		addItem('播完当前音频就停止', st.timerTrack, endAfterTrack);
	}

	function endAfterTrack() {
		st.timerEnd = 0;
		st.timerExpired = false;
		st.timerTrack = true;
		closeSheet();
		toast.inf(3, '定时关闭：播完当前曲目后停止');
		repaint();
	}
	function setTimer(min) {
		st.timerEnd = Date.now() + min * 60000;
		st.timerExpired = false;
		st.timerTrack = false;
		closeSheet();
		toast.inf(3, '定时关闭：' + min + ' 分钟后' + (st.timerWait ? '，播完当前曲目后停止' : '停止'));
		repaint();
	}
	function cancelTimer() {
		st.timerEnd = 0;
		st.timerExpired = false;
		st.timerTrack = false;
		closeSheet();
		toast.inf(3, '已关闭定时');
		repaint();
	}

	function setOpen(open) {
		if (r.is_open == open) return;
		r.is_open = open;
		clmod(document.documentElement, 'np_open', open);
		clmod(root, 'open', open);
		root.setAttribute('aria-hidden', open ? 'false' : 'true');
		if (open) {
			closeSheet();
			closeSpeed();
			refresh();
			repaint();
		}
		else {
			closeSheet();
			closeSpeed();
			saveNow(true);
		}
	}

	function setvis() {
		var no = !has(perms, 'read') || showfile.abrt;
		var wt = ebi('wtoggle');
		if (wt) wt.style.display = no ? 'none' : '';
		if (no && r.is_open) r.close();
	}

	r.open = function () { setOpen(true); return true; };
	r.close = function () { if (!r.is_open) return false; setOpen(false); return true; };
	r.toggle = function (e) {
		if (r.is_open) r.close();
		else r.open();
		if (e) ev(e);
		return false;
	};
	r.is_open = false;
	r.tick = tick;
	r.refresh = refresh;
	r.repaint = repaint;
	r.track = track;
	r.meta = meta;
	r.onpause = onpause;
	r.onplaying = onplaying;
	r.onprogress = onprogress;
	r.beforePlay = beforePlay;
	r.onEnded = onEnded;
	r.newOrder = newOrder;
	r.loadwave = loadwave;
	r.unwave = unwave;
	r.saveNow = saveNow;
	r.setvis = setvis;
	r.speed = function () { return st.speed; };
	r.mode = function () { return st.mode; };
	r.timerLabel = timerLabel;

	initDom();
	setInterval(tick, 200);
	return r;
})();

/* ===== player extension: adapt upstream player without editing browser.js ===== */
(function () {
	"use strict";

	var oldWidget = document.getElementById('widget');
	var toggle = document.getElementById('wtoggle');
	if (toggle)
		document.body.appendChild(toggle);
	if (oldWidget) {
		oldWidget.style.display = 'none';
		oldWidget.className = 'old-player-hidden';
	}

	// remove duplicated player settings that are now owned by npui
	(function () {
		var ids = ['au_loop', 'au_one', 'au_shuf', 'au_prescan', 'au_compact'],
			a, el;
		for (a = 0; a < ids.length; a++) {
			el = document.getElementById(ids[a]);
			if (el && el.parentNode)
				el.parentNode.removeChild(el);
		}
		el = document.getElementById('pb_mode');
		if (el && el.parentNode && el.parentNode.parentNode)
			el.parentNode.parentNode.removeChild(el.parentNode);
		el = document.getElementById('pb_tint');
		if (el && el.parentNode && el.parentNode.parentNode)
			el.parentNode.parentNode.removeChild(el.parentNode);
	})();

	// old player's UI timers/canvases are hidden and unused
	if (window.mpui)
		mpui.progress_updater = function () {};
	if (window.pbar) {
		pbar.onresize = pbar.drawpos = pbar.drawbuf = function () {};
		pbar.unwave = pbar.loadwaves = function () {};
	}
	if (window.vbar && vbar.onresize)
		vbar.onresize = function () {};

	// old widget toggle -> new player
	var wtico = document.getElementById('wtico');
	if (wtico)
		wtico.onclick = function (e) { ev(e); npui.toggle(); return false; };

	// old per-session shuffle can leave mp.order shuffled; reset it once
	if (mpl.shuf) {
		mpl.shuf = false;
		try { if (mp) mp.read_order(); } catch (ex) {}
	}

	// skip-silence: silent parts override the user speed, other parts return to it
	(function () {
		var ssint = 0, config = null, npaint = 0;
		function load() {
			if (!afilt.ssg)
				return false;
			config = {
				vthresh: afilt.sscv[0],
				sthresh: afilt.sscv[1],
				etresh: afilt.sscv[2],
				sspeed: clamp(afilt.sscv[3], 0.15, 8.0),
				rspeed: 0.2,
				loopInterval: 25
			};
			return true;
		}
		function base() { return npui && npui.speed ? npui.speed() : 1; }
		function stop() {
			clearInterval(ssint);
			ssint = 0;
			if (!mp) return;
			if (afilt.ssg) afilt.ssg.gain.value = 1;
			var b = base();
			if (mp.au && mp.au._ss) mp.au.playbackRate = b;
			if (mp.au2 && mp.au2._ss) mp.au2.playbackRate = b;
		}
		function detect() {
			if (!mp || !mp.au) return;
			var ae = mp.au;
			ae._ss = true;
			if (!config && !load()) return;
			var gain = afilt.ssg.gain;
			var duration = ae.duration || 0;
			var slimit = duration * (config.sthresh / 100);
			var elimit = duration * (1 - (config.etresh / 100));
			var in_limits = ae.currentTime < slimit || ae.currentTime > elimit;
			var b = base();
			var tspeed = b, tvol = 1, silent = false;
			if (in_limits) {
				var da = new Uint8Array(afilt.ssa.frequencyBinCount);
				afilt.ssa.getByteFrequencyData(da);
				var maxvol = 0;
				for (var i = 0; i < da.length; i++)
					if (da[i] > maxvol) maxvol = da[i];
				if (++npaint > 4) {
					npaint = 0;
					var el = ebi('au_ss');
					if (el) el.innerHTML = maxvol;
				}
				if (maxvol < config.vthresh) {
					tspeed = config.sspeed;
					tvol = 0;
					silent = true;
				}
			}
			if (silent) {
				if (Math.abs(ae.playbackRate - tspeed) > 0.01)
					ae.playbackRate += (tspeed - ae.playbackRate) * config.rspeed;
				if (Math.abs(gain.value - tvol) > 0.01)
					gain.value += (tvol - gain.value) * config.rspeed;
			} else {
				ae.playbackRate = b;
				gain.value = 1;
			}
		}
		var oldStop = mpss.stop;
		try { oldStop(); } catch (ex) {}
		mpss.stop = stop;
		mpss.go = function () {
			if (!ssint && afilt.ssen && load())
				ssint = setInterval(detect, config.loopInterval);
		};
		if (mp && mp.au && afilt.ssen)
			mpss.go();
	})();

	// preserve upstream engine, intercept its UI side effects
	var enginePlay = window.play;

	function rewire(au) {
		if (!au) return;
		au.loop = false;
		au.onended = npEvauEnd;
		au.onprogress = npui.onprogress;
		au.onplaying = npui.onplaying;
		au.onpause = npui.onpause;
		au.onloadeddata = mp.nopause;
		au.onloadedmetadata = function () { mp.nopause(); npui.meta(this); };
	}

	function installMS() {
		if (!mpl.os_ctl || !navigator.mediaSession) return;
		try {
			navigator.mediaSession.setActionHandler('play', npMplay);
			navigator.mediaSession.setActionHandler('pause', npMpause);
			navigator.mediaSession.setActionHandler('seekbackward', mpl.os_seek ? function () { npSeekRel(-15); } : null);
			navigator.mediaSession.setActionHandler('seekforward', mpl.os_seek ? function () { npSeekRel(15); } : null);
			navigator.mediaSession.setActionHandler('previoustrack', npPrev);
			navigator.mediaSession.setActionHandler('nexttrack', npNext);
		}
		catch (ex) {}
	}

	function npPlay(tid, is_ev, seek) {
		npui.beforePlay();
		var r = enginePlay(tid, is_ev, seek);
		if (!mp || !mp.au)
			return r;
		var au = mp.au;
		rewire(au);
		try { if (window.widget && widget.close) widget.close(); } catch (ex) {}
		npui.track(au.tid, au.rsrc || au.osrc, seek);
		npui.open();
		installMS();
		return r;
	}

	function npEvPlay(e) {
		ev(e);
		var a = this;
		var fade = !mp.au || mp.au.paused;
		npui.open();
		npPlay(a.getAttribute('id').slice(1), true);
		if (fade)
			mp.fade_in();
		return false;
	}

	function npNext(e) {
		ev(e);
		if (!mp || !mp.order || !mp.order.length)
			return;
		var i = mp.au ? mp.order.indexOf(mp.au.tid) : -1;
		i = i < 0 ? 0 : (i + 1) % mp.order.length;
		npPlay(mp.order[i], true);
	}

	function npPrev(e) {
		ev(e);
		if (!mp || !mp.order || !mp.order.length)
			return;
		if (mp.au && !mp.au.paused && mp.au.currentTime > 3)
			return npSeekSec(0);
		var i = mp.au ? mp.order.indexOf(mp.au.tid) : 0;
		i = (i - 1 + mp.order.length) % mp.order.length;
		npPlay(mp.order[i], true);
	}

	function npPlayPause(e) {
		ev(e);
		if (mp && mp.au) {
			if (mp.au.paused)
				mp.fade_in();
			else
				mp.fade_out();
			npui.tick();
		}
		else
			npPlay(0, true);
	}

	function npMplay(e) {
		if (mp && mp.au && !mp.au.paused)
			return;
		npPlayPause(e);
	}

	function npMpause(e) {
		if (mp.cd_pause > Date.now() - 100)
			return;
		if (mp.au && mp.au.paused)
			return;
		npPlayPause(e);
	}

	function npSeekSec(sec) {
		if (!mp || !mp.au || !isNum(sec))
			return;
		mp.nopause();
		mp.au.currentTime = sec;
		if (mp.au.paused)
			mp.fade_in();
		npui.saveNow(true);
		npui.repaint();
	}

	function npSeekRel(sec) {
		if (mp && mp.au)
			npSeekSec(mp.au.currentTime + sec);
	}

	function npSeekMul(mul) {
		if (mp && mp.au)
			npSeekSec(mp.au.duration * mul);
	}

	function npEvauEnd(e) {
		if (npui.onEnded())
			return;
		if (npui.mode() == 'one') {
			ev(e);
			if (mp && mp.au) {
				mp.au.currentTime = 0;
				mp.au.play();
			}
			return;
		}
		npNext(e);
	}

	window.play = npPlay;
	window.ev_play = npEvPlay;
	window.next_song = npNext;
	window.prev_song = npPrev;
	window.playpause = npPlayPause;
	window.mplay = npMplay;
	window.mpause = npMpause;
	window.seek_au_sec = npSeekSec;
	window.seek_au_rel = npSeekRel;
	window.seek_au_mul = npSeekMul;
	window.evau_end = npEvauEnd;

	// old announce writes hidden metadata; keep its tags but install our handlers
	var oldAnnounce = mpl.announce;
	mpl.announce = function () {
		oldAnnounce.apply(mpl, arguments);
		installMS();
	};

	// old play links have onclick=old ev_play; capture first and redirect
	document.addEventListener('click', function (e) {
		var a = e.target && e.target.closest ? e.target.closest('#files a.play, #ggrid a.play') : null;
		if (!a) return;
		e.preventDefault();
		e.stopImmediatePropagation();
		npEvPlay.call(a, e);
	}, true);

	// if a song was already started (hash autoplay) before this script loaded
	function adopt() {
		if (!mp || !mp.au)
			return;
		rewire(mp.au);
		try { if (window.widget && widget.close) widget.close(); } catch (ex) {}
		npui.track(mp.au.tid, mp.au.rsrc || mp.au.osrc, mp.au.currentTime > 0.1 ? mp.au.currentTime : 1);
		npui.open();
		installMS();
	}
	if (mp && mp.au)
		adopt();
	else
		window.addEventListener('load', function () { if (mp && mp.au) adopt(); });

	// never let the old bar show again
	if (window.widget && widget.set) {
		var oldSet = widget.set;
		widget.set = function () {
			var r = oldSet.apply(widget, arguments);
			if (oldWidget)
				oldWidget.style.display = 'none';
			return r;
		};
	}
})();
