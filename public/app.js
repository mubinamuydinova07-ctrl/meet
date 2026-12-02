const $ = (id) => document.getElementById(id);

const svg = (body) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

const icons = {
  video: svg('<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-3v10l-6-3"/>'),
  mic: svg('<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/>'),
  micOff: svg('<line x1="2" y1="2" x2="22" y2="22"/><path d="M18.9 13.2A7 7 0 0 0 19 12v-2"/><path d="M5 10v2a7 7 0 0 0 12 5"/><path d="M15 9.3V4a3 3 0 0 0-5.9-.6"/><path d="M9 9v3a3 3 0 0 0 5.1 2.1"/><line x1="12" y1="19" x2="12" y2="23"/>'),
  cam: svg('<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>'),
  camOff: svg('<line x1="2" y1="2" x2="22" y2="22"/><path d="M10.7 6H14a2 2 0 0 1 2 2v2.3l1 1L23 7v10a2 2 0 0 1-.3 1.1"/><path d="M16 16a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.3"/>'),
  share: svg('<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4M12 13V7m-3 3 3-3 3 3"/>'),
  chat: svg('<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.6 9.6 0 0 1-4-.9L3 21l1.9-4.5A8.4 8.4 0 0 1 12 3.1a8.4 8.4 0 0 1 9 8.4z"/>'),
  people: svg('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>'),
  settings: svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.6V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.6 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  leave: svg('<path d="M10.7 13.3a16 16 0 0 0 3.4 2.6l1.3-1.3a2 2 0 0 1 2.1-.4 12.8 12.8 0 0 0 2.8.7 2 2 0 0 1 1.7 2v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.7 19.7 0 0 1-6-6A19.8 19.8 0 0 1 2 5.6 2 2 0 0 1 4 3.5h3a2 2 0 0 1 2 1.7 12.8 12.8 0 0 0 .7 2.8 2 2 0 0 1-.4 2.1L8.3 10.7"/><line x1="22" y1="2" x2="2" y2="22"/>'),
  close: svg('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>'),
  send: svg('<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>'),
  link: svg('<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"/>'),
  userPlus: svg('<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="17" y1="11" x2="23" y2="11"/>')
};

function setIcon(element, name) {
  if (!element) return;
  element.dataset.icon = name;
  element.innerHTML = icons[name] || '';
}

document.querySelectorAll('[data-icon]').forEach((element) => setIcon(element, element.dataset.icon));

const state = {
  socket: null,
  config: { iceServers: [], maxParticipants: 8 },
  roomId: null,
  name: '',
  me: null,
  peers: new Map(),
  localStream: null,
  realCameraTrack: null,
  realMicTrack: null,
  placeholderVideo: null,
  placeholderAudio: null,
  placeholderCanvas: null,
  audioContext: null,
  screenStream: null,
  sharing: false,
  muted: false,
  cameraOff: false,
  inRoom: false,
  joining: false,
  unreadChat: 0,
  nameSaved: localStorage.getItem('meetly-name') || ''
};

let toastTimer = null;

function toast(message, type = 'info') {
  const element = $('toast');
  element.textContent = message;
  element.className = `toast ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.add('hidden'), 4000);
}

function initials(name) {
  const parts = (name || '?').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  return (parts[0][0] + (parts[1] ? parts[1][0] : '')).toUpperCase();
}

function mediaErrorMessage(error) {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    return 'Camera and mic need HTTPS or localhost.';
  }
  if (error && ['NotAllowedError', 'PermissionDeniedError', 'SecurityError'].includes(error.name)) {
    return 'Camera or mic permission was denied. Allow access in your browser and try again.';
  }
  if (error && ['NotFoundError', 'DevicesNotFoundError', 'OverconstrainedError'].includes(error.name)) {
    return 'No usable camera or microphone was found.';
  }
  return (error && error.message) || 'Could not start camera or microphone.';
}

function getRoomFromUrl() {
  const match = location.pathname.match(/^\/r\/([A-Za-z0-9_-]{3,32})\/?$/);
  return match ? match[1] : null;
}

function parseRoomInput(raw) {
  const value = (raw || '').trim();
  if (!value) return null;
  try {
    const url = new URL(value);
    const match = url.pathname.match(/\/r\/([A-Za-z0-9_-]{3,32})/);
    if (match) return match[1];
  } catch (_) {
    if (/^[A-Za-z0-9_-]{3,32}$/.test(value)) return value;
  }
  return null;
}

function generateRoomId() {
  const alphabet = 'abcdefghjkmnpqrstuvwxyz23456789';
  let id = '';
  for (let index = 0; index < 10; index += 1) {
    id += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return id;
}

function generateName() {
  return `Guest ${Math.floor(100 + Math.random() * 900)}`;
}

async function loadConfig() {
  try {
    const response = await fetch('/api/config');
    if (response.ok) state.config = await response.json();
  } catch (_) {
    state.config = { iceServers: [{ urls: ['stun:stun.l.google.com:19302'] }], maxParticipants: 8 };
  }
}

const configReady = loadConfig();

function showView(name) {
  $('homeView').classList.toggle('hidden', name !== 'home');
  $('roomView').classList.toggle('hidden', name !== 'room');
}

function createPlaceholderVideo() {
  if (!HTMLCanvasElement.prototype.captureStream) return null;
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 360;
  const context = canvas.getContext('2d');
  context.fillStyle = '#2a2b2e';
  context.fillRect(0, 0, canvas.width, canvas.height);
  state.placeholderCanvas = canvas;
  return canvas.captureStream(5).getVideoTracks()[0];
}

function createPlaceholderAudio() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  try {
    state.audioContext = state.audioContext || new AudioContextClass();
    return state.audioContext.createMediaStreamDestination().stream.getAudioTracks()[0];
  } catch (_) {
    return null;
  }
}

async function initLocalMedia() {
  const videoConstraints = { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' };
  const audioConstraints = { echoCancellation: true, noiseSuppression: true, autoGainControl: true };
  let stream = null;

  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: videoConstraints, audio: audioConstraints });
    } catch (error) {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: videoConstraints, audio: false });
        toast('Mic unavailable. You joined with video only.', 'error');
      } catch (_) {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ audio: audioConstraints, video: false });
          toast('Camera unavailable. You joined with audio only.', 'error');
        } catch (_) {
          toast(mediaErrorMessage(error), 'error');
        }
      }
    }
  } else {
    toast('Camera and mic need HTTPS or localhost. Joining without media.', 'error');
  }

  const camera = stream ? stream.getVideoTracks()[0] : null;
  const microphone = stream ? stream.getAudioTracks()[0] : null;

  state.realCameraTrack = camera || null;
  state.realMicTrack = microphone || null;
  state.placeholderVideo = createPlaceholderVideo();
  state.placeholderAudio = createPlaceholderAudio();

  const tracks = [camera || state.placeholderVideo, microphone || state.placeholderAudio].filter(Boolean);
  state.localStream = new MediaStream(tracks);
  state.cameraOff = !camera;
  state.muted = !microphone;

  const audio = state.localStream.getAudioTracks()[0];
  if (audio) audio.enabled = !state.muted;

  if (camera) {
    camera.addEventListener('ended', () => {
      if (state.realCameraTrack !== camera) return;
      state.realCameraTrack = null;
      state.cameraOff = true;
      replaceVideoTrack(state.placeholderVideo);
      updateLocalTile();
      broadcastState();
    });
  }

  updateLocalTile();
  updateControls();
}

async function startCall(roomId, name) {
  if (state.joining) return;
  state.joining = true;
  state.roomId = roomId;
  state.name = name;
  state.inRoom = true;
  localStorage.setItem('meetly-name', name);

  showView('room');
  $('roomCodeLabel').textContent = roomId;

  await configReady;
  await initLocalMedia();
  await updateDeviceLists();
  connectSocket();

  state.joining = false;
}

function createMeeting() {
  const name = $('homeName').value.trim() || generateName();
  const roomId = generateRoomId();
  history.pushState({}, '', `/r/${roomId}`);
  startCall(roomId, name);
}

function joinFromHome() {
  const name = $('homeName').value.trim() || generateName();
  const roomId = parseRoomInput($('joinInput').value);
  if (!roomId) {
    $('homeError').textContent = 'Enter a valid meeting link or code (3–32 letters, numbers, - or _).';
    return;
  }
  $('homeError').textContent = '';
  history.pushState({}, '', `/r/${roomId}`);
  startCall(roomId, name);
}

function ensureLocalTile() {
  let tile = $('localTile');
  if (!tile) {
    tile = document.createElement('div');
    tile.id = 'localTile';
    tile.className = 'tile local';
    tile.innerHTML = '<video autoplay playsinline muted></video><div class="tile-avatar"></div><div class="tile-label"></div><div class="mic-badge"></div>';
    $('videoGrid').appendChild(tile);
  }
  return tile;
}

function updateLocalTile() {
  if (!state.localStream) return;
  const tile = ensureLocalTile();
  const video = tile.querySelector('video');
  if (video.srcObject !== state.localStream) {
    video.srcObject = state.localStream;
    video.play().catch(() => {});
  }
  tile.classList.toggle('camera-off', Boolean(state.cameraOff));
  tile.querySelector('.tile-label').textContent = `${state.name} (You)`;
  tile.querySelector('.tile-avatar').textContent = initials(state.name);
  tile.querySelector('.mic-badge').innerHTML = state.muted ? icons.micOff : icons.mic;
}

function ensurePeerTile(peer) {
  if (peer.tile) return peer.tile;
  const tile = document.createElement('div');
  tile.className = 'tile';
  tile.innerHTML = '<video autoplay playsinline></video><div class="tile-avatar"></div><div class="tile-label"></div><div class="mic-badge"></div>';
  const localTile = $('localTile');
  if (localTile) $('videoGrid').insertBefore(tile, localTile);
  else $('videoGrid').appendChild(tile);
  const video = tile.querySelector('video');
  video.srcObject = peer.stream;
  video.play().catch(() => {});
  peer.tile = tile;
  updatePeerTile(peer);
  return tile;
}

function updatePeerTile(peer) {
  if (!peer.tile) return;
  const videoTrack = peer.stream.getVideoTracks()[0];
  const off = Boolean(peer.cameraOff || !videoTrack || videoTrack.muted);
  peer.tile.classList.toggle('camera-off', off);
  peer.tile.querySelector('.tile-label').textContent = peer.name;
  peer.tile.querySelector('.tile-avatar').textContent = initials(peer.name);
  peer.tile.querySelector('.mic-badge').innerHTML = peer.muted ? icons.micOff : icons.mic;
}

function addInitialTransceivers(pc) {
  const audio = state.localStream && state.localStream.getAudioTracks()[0];
  const video = state.localStream && state.localStream.getVideoTracks()[0];
  if (audio) pc.addTrack(audio, state.localStream);
  else pc.addTransceiver('audio', { direction: 'recvonly' });
  if (video) pc.addTrack(video, state.localStream);
  else pc.addTransceiver('video', { direction: 'recvonly' });
}

function createPeer(peerInfo, polite) {
  const id = peerInfo.id;
  const pc = new RTCPeerConnection({ iceServers: state.config.iceServers });
  const peer = {
    id,
    name: peerInfo.name || 'Guest',
    pc,
    stream: new MediaStream(),
    tile: null,
    polite,
    makingOffer: false,
    ignoreOffer: false,
    candidates: [],
    muted: Boolean(peerInfo.muted),
    cameraOff: Boolean(peerInfo.cameraOff),
    sharing: Boolean(peerInfo.sharing)
  };

  state.peers.set(id, peer);

  pc.onnegotiationneeded = async () => {
    if (pc.signalingState !== 'stable' || peer.makingOffer) return;
    try {
      peer.makingOffer = true;
      await pc.setLocalDescription(await pc.createOffer());
      sendSignal(id, { description: pc.localDescription });
    } catch (error) {
      console.warn('Negotiation failed', error);
    } finally {
      peer.makingOffer = false;
    }
  };

  pc.onicecandidate = (event) => {
    if (event.candidate) sendSignal(id, { candidate: event.candidate });
  };

  pc.ontrack = (event) => {
    if (!peer.stream.getTracks().includes(event.track)) peer.stream.addTrack(event.track);
    ensurePeerTile(peer);
    event.track.onmute = () => updatePeerTile(peer);
    event.track.onunmute = () => updatePeerTile(peer);
    updatePeerTile(peer);
  };

  pc.onconnectionstatechange = () => {
    if (pc.connectionState === 'failed') {
      try { pc.restartIce(); } catch (_) {}
    }
    updatePeerTile(peer);
  };

  addInitialTransceivers(pc);
  return peer;
}

function sendSignal(to, data) {
  if (state.socket && state.socket.connected) state.socket.emit('signal', { to, data });
}

async function handleSignal(message) {
  if (!message || !message.from || !message.data) return;
  const from = message.from;
  const data = message.data;
  let peer = state.peers.get(from);
  if (!peer) {
    peer = createPeer({ id: from, name: 'Guest' }, state.me ? state.me.id.localeCompare(from) > 0 : false);
  }
  const pc = peer.pc;

  try {
    if (data.description) {
      const description = data.description;
      const collision = description.type === 'offer' && (peer.makingOffer || pc.signalingState !== 'stable');
      peer.ignoreOffer = !peer.polite && collision;
      if (peer.ignoreOffer) return;

      await pc.setRemoteDescription(description);
      for (const candidate of peer.candidates) {
        try { await pc.addIceCandidate(candidate); } catch (_) {}
      }
      peer.candidates = [];

      if (description.type === 'offer') {
        await pc.setLocalDescription(await pc.createAnswer());
        sendSignal(from, { description: pc.localDescription });
      }
    } else if (data.candidate) {
      if (peer.ignoreOffer) return;
      if (pc.remoteDescription) {
        try { await pc.addIceCandidate(data.candidate); } catch (_) {}
      } else {
        peer.candidates.push(data.candidate);
      }
    }
  } catch (error) {
    console.warn('Signal handling failed', error);
  }
}

function handleRoomState(data) {
  state.me = data.me;
  for (const peerInfo of data.peers) {
    if (!state.peers.has(peerInfo.id)) {
      createPeer(peerInfo, state.me.id.localeCompare(peerInfo.id) > 0);
    }
  }
  updatePeoplePanel();
}

function handleUserJoined(peerInfo) {
  if (!state.me || !peerInfo || peerInfo.id === state.me.id || state.peers.has(peerInfo.id)) return;
  createPeer(peerInfo, state.me.id.localeCompare(peerInfo.id) > 0);
  updatePeoplePanel();
}

function handleUserLeft(data) {
  const peer = state.peers.get(data.id);
  if (!peer) return;
  try { peer.pc.close(); } catch (_) {}
  if (peer.tile) peer.tile.remove();
  state.peers.delete(data.id);
  updatePeoplePanel();
  refreshStage();
}

function handlePeerState(data) {
  const peer = state.peers.get(data.id);
  if (!peer) return;
  if (typeof data.name === 'string') peer.name = data.name;
  for (const key of ['muted', 'cameraOff', 'sharing']) {
    if (typeof data[key] === 'boolean') peer[key] = data[key];
  }
  updatePeerTile(peer);
  updatePeoplePanel();
  refreshStage();
}

function appendChatMessage(message) {
  const wrap = document.createElement('div');
  wrap.className = `message${state.me && message.id === state.me.id ? ' mine' : ''}`;

  const meta = document.createElement('div');
  meta.className = 'message-meta';
  const name = document.createElement('span');
  name.textContent = message.name;
  const time = document.createElement('span');
  time.textContent = new Date(message.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  meta.append(name, time);

  const text = document.createElement('div');
  text.className = 'message-text';
  text.textContent = message.text;

  wrap.append(meta, text);
  const box = $('chatMessages');
  box.appendChild(wrap);
  box.scrollTop = box.scrollHeight;
}

function handleChatMessage(message) {
  appendChatMessage(message);
  const isMine = state.me && message.id === state.me.id;
  if (!isMine && $('chatPanel').classList.contains('hidden')) {
    state.unreadChat += 1;
    updateControls();
  }
}

function resetPeers() {
  for (const peer of state.peers.values()) {
    try { peer.pc.close(); } catch (_) {}
    if (peer.tile) peer.tile.remove();
  }
  state.peers.clear();
  hideStage();
  updatePeoplePanel();
}

function connectSocket() {
  if (typeof io !== 'function') {
    toast('Connection library failed to load. Refresh the page.', 'error');
    return;
  }

  const socket = io();
  state.socket = socket;

  socket.on('connect', () => {
    socket.emit('join-room', { roomId: state.roomId, name: state.name }, (response) => {
      if (response && response.error) {
        toast(response.error, 'error');
        leaveRoom();
      }
    });
  });

  socket.on('disconnect', () => {
    toast('Connection lost. Trying to reconnect…', 'error');
    resetPeers();
  });

  socket.on('room-state', handleRoomState);
  socket.on('user-joined', handleUserJoined);
  socket.on('user-left', handleUserLeft);
  socket.on('peer-state', handlePeerState);
  socket.on('signal', handleSignal);
  socket.on('chat-message', handleChatMessage);
}

function updatePeoplePanel() {
  const list = $('peopleList');
  if (!list) return;
  list.innerHTML = '';

  const self = document.createElement('div');
  self.className = 'person-row';
  self.innerHTML = '<div class="person-avatar"></div><div class="person-name"></div><div class="person-status"></div>';
  self.querySelector('.person-avatar').textContent = initials(state.name || 'You');
  self.querySelector('.person-name').textContent = `${state.name || 'You'} (You)`;
  self.querySelector('.person-status').innerHTML = state.muted ? icons.micOff : icons.mic;
  list.appendChild(self);

  for (const peer of state.peers.values()) {
    const row = document.createElement('div');
    row.className = 'person-row';
    row.innerHTML = '<div class="person-avatar"></div><div class="person-name"></div><div class="person-status"></div>';
    row.querySelector('.person-avatar').textContent = initials(peer.name);
    row.querySelector('.person-name').textContent = peer.name;
    row.querySelector('.person-status').innerHTML = `${peer.cameraOff ? icons.camOff : ''}${peer.muted ? icons.micOff : ''}`;
    list.appendChild(row);
  }

  $('participantCount').textContent = String(state.peers.size + 1);
}

function updateControls() {
  const micButton = $('micBtn');
  micButton.classList.toggle('off', state.muted);
  setIcon(micButton.querySelector('.icon'), state.muted ? 'micOff' : 'mic');

  const cameraButton = $('camBtn');
  cameraButton.classList.toggle('off', state.cameraOff);
  setIcon(cameraButton.querySelector('.icon'), state.cameraOff ? 'camOff' : 'cam');

  $('shareBtn').classList.toggle('active', state.sharing);
  $('chatBtn').classList.toggle('active', !$('chatPanel').classList.contains('hidden'));
  $('peopleBtn').classList.toggle('active', !$('peoplePanel').classList.contains('hidden'));
  $('chatBadge').classList.toggle('hidden', state.unreadChat === 0);
}

function broadcastState() {
  if (state.socket && state.socket.connected) {
    state.socket.emit('peer-state', {
      muted: state.muted,
      cameraOff: state.cameraOff,
      sharing: state.sharing
    });
  }
  updatePeoplePanel();
  updateControls();
}

async function replaceTrack(kind, track) {
  for (const peer of state.peers.values()) {
    const sender = peer.pc.getSenders().find((item) => item.track && item.track.kind === kind);
    if (!sender) continue;
    try { await sender.replaceTrack(track || null); } catch (_) {}
  }
}

function replaceVideoTrack(track) {
  return replaceTrack('video', track);
}

function replaceAudioTrack(track) {
  return replaceTrack('audio', track);
}

function toggleMic() {
  state.muted = !state.muted;
  const audio = state.localStream && state.localStream.getAudioTracks()[0];
  if (audio) audio.enabled = !state.muted;
  broadcastState();
}

async function toggleCamera() {
  if (!state.realCameraTrack && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' },
        audio: false
      });
      state.realCameraTrack = stream.getVideoTracks()[0];
      state.realCameraTrack.addEventListener('ended', () => {
        state.realCameraTrack = null;
        state.cameraOff = true;
        replaceVideoTrack(state.placeholderVideo);
        updateLocalTile();
        broadcastState();
      });
    } catch (error) {
      toast(mediaErrorMessage(error), 'error');
      return;
    }
  }

  state.cameraOff = !state.cameraOff;
  if (!state.sharing) await replaceVideoTrack(state.cameraOff ? state.placeholderVideo : state.realCameraTrack);
  updateLocalTile();
  broadcastState();
}

function showStage(label, stream) {
  $('shareStage').classList.remove('hidden');
  $('videoGrid').classList.add('filmstrip');
  const video = $('stageVideo');
  if (video.srcObject !== stream) {
    video.srcObject = stream;
    video.play().catch(() => {});
  }
  $('stageLabel').textContent = `${label} is presenting`;
}

function hideStage() {
  $('shareStage').classList.add('hidden');
  $('videoGrid').classList.remove('filmstrip');
  $('stageVideo').srcObject = null;
}

function refreshStage() {
  if (state.sharing && state.screenStream) {
    showStage(`${state.name} (You)`, state.screenStream);
    return;
  }
  const presenter = [...state.peers.values()].find((peer) => peer.sharing);
  if (presenter) showStage(presenter.name, presenter.stream);
  else hideStage();
}

async function toggleShare() {
  if (state.sharing) {
    stopShare();
    return;
  }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
    toast('Screen sharing is not supported in this browser.', 'error');
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 15 }, audio: false });
    const track = stream.getVideoTracks()[0];
    state.screenStream = stream;
    state.sharing = true;
    await replaceVideoTrack(track);
    track.addEventListener('ended', () => stopShare());
    refreshStage();
    broadcastState();
  } catch (error) {
    if (error && !['NotAllowedError', 'AbortError'].includes(error.name)) {
      toast('Screen sharing could not start.', 'error');
    }
  }
}

function stopShare(notify = true) {
  if (!state.sharing) return;
  state.sharing = false;
  if (state.screenStream) state.screenStream.getTracks().forEach((track) => track.stop());
  state.screenStream = null;
  replaceVideoTrack(state.cameraOff ? state.placeholderVideo : state.realCameraTrack);
  refreshStage();
  if (notify) broadcastState();
  else updateControls();
}

function fillSelect(select, devices, activeId) {
  if (!select) return;
  select.innerHTML = '';
  devices.forEach((device, index) => {
    const option = document.createElement('option');
    option.value = device.deviceId;
    option.textContent = device.label || `Device ${index + 1}`;
    select.appendChild(option);
  });
  if (activeId) select.value = activeId;
}

async function updateDeviceLists() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    fillSelect($('cameraSelect'), devices.filter((device) => device.kind === 'videoinput'), state.realCameraTrack && state.realCameraTrack.getSettings().deviceId);
    fillSelect($('micSelect'), devices.filter((device) => device.kind === 'audioinput'), state.realMicTrack && state.realMicTrack.getSettings().deviceId);
  } catch (_) {}
}

async function changeDevice(kind, deviceId) {
  if (!deviceId || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
  const constraints = kind === 'video'
    ? { video: { deviceId: { exact: deviceId }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false }
    : { audio: { deviceId: { exact: deviceId }, echoCancellation: true, noiseSuppression: true, autoGainControl: true }, video: false };

  try {
    const stream = await navigator.mediaDevices.getUserMedia(constraints);
    const track = kind === 'video' ? stream.getVideoTracks()[0] : stream.getAudioTracks()[0];
    if (!track) return;

    const oldTrack = kind === 'video' ? state.realCameraTrack : state.realMicTrack;
    const otherTracks = state.localStream.getTracks().filter((item) => item.kind !== track.kind);
    state.localStream = new MediaStream([...otherTracks, track]);
    if (oldTrack) oldTrack.stop();

    if (kind === 'video') {
      state.realCameraTrack = track;
      if (!state.cameraOff && !state.sharing) await replaceVideoTrack(track);
      track.addEventListener('ended', () => {
        if (state.realCameraTrack !== track) return;
        state.realCameraTrack = null;
        state.cameraOff = true;
        replaceVideoTrack(state.placeholderVideo);
        updateLocalTile();
        broadcastState();
      });
    } else {
      state.realMicTrack = track;
      track.enabled = !state.muted;
      await replaceAudioTrack(track);
    }

    updateLocalTile();
    updateControls();
  } catch (error) {
    toast(mediaErrorMessage(error), 'error');
  }
}

function togglePanel(which) {
  const chat = $('chatPanel');
  const people = $('peoplePanel');
  const target = which === 'chat' ? chat : people;
  const opening = target.classList.contains('hidden');
  chat.classList.add('hidden');
  people.classList.add('hidden');
  if (opening) target.classList.remove('hidden');
  if (which === 'chat' && opening) state.unreadChat = 0;
  updateControls();
}

function openInvite() {
  $('inviteLinkInput').value = location.href;
  $('inviteModal').classList.remove('hidden');
  $('shareInviteBtn').classList.toggle('hidden', !navigator.share);
}

async function copyInvite() {
  const link = $('inviteLinkInput').value || location.href;
  try {
    await navigator.clipboard.writeText(link);
    toast('Invite link copied', 'success');
  } catch (_) {
    const input = $('inviteLinkInput');
    input.focus();
    input.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch (_) {}
    toast(copied ? 'Invite link copied' : 'Select the link and copy it manually', copied ? 'success' : 'error');
  }
}

async function shareInvite() {
  try {
    await navigator.share({ title: 'Join my Meetly meeting', url: $('inviteLinkInput').value || location.href });
  } catch (_) {}
}

function closeModals() {
  $('inviteModal').classList.add('hidden');
  $('settingsModal').classList.add('hidden');
}

function leaveRoom() {
  stopShare(false);
  if (state.socket) {
    state.socket.disconnect();
    state.socket = null;
  }
  resetPeers();

  if (state.localStream) state.localStream.getTracks().forEach((track) => track.stop());
  if (state.audioContext) {
    state.audioContext.close().catch(() => {});
    state.audioContext = null;
  }

  state.localStream = null;
  state.realCameraTrack = null;
  state.realMicTrack = null;
  state.placeholderVideo = null;
  state.placeholderAudio = null;
  state.me = null;
  state.roomId = null;
  state.inRoom = false;
  state.unreadChat = 0;
  state.muted = false;
  state.cameraOff = false;

  $('videoGrid').innerHTML = '';
  $('chatMessages').innerHTML = '';
  $('chatInput').value = '';
  $('chatPanel').classList.add('hidden');
  $('peoplePanel').classList.add('hidden');
  closeModals();

  showView('home');
  history.pushState({}, '', '/');
}

$('newMeetingBtn').addEventListener('click', createMeeting);
$('joinBtn').addEventListener('click', joinFromHome);
$('joinInput').addEventListener('keydown', (event) => {
  if (event.key === 'Enter') joinFromHome();
});
$('homeName').addEventListener('keydown', (event) => {
  if (event.key === 'Enter') createMeeting();
});

$('micBtn').addEventListener('click', toggleMic);
$('camBtn').addEventListener('click', () => toggleCamera());
$('shareBtn').addEventListener('click', () => toggleShare());
$('chatBtn').addEventListener('click', () => togglePanel('chat'));
$('peopleBtn').addEventListener('click', () => togglePanel('people'));
$('closeChatBtn').addEventListener('click', () => togglePanel('chat'));
$('closePeopleBtn').addEventListener('click', () => togglePanel('people'));
$('settingsBtn').addEventListener('click', () => {
  $('settingsModal').classList.remove('hidden');
  updateDeviceLists();
});
$('leaveBtn').addEventListener('click', leaveRoom);

$('cameraSelect').addEventListener('change', (event) => changeDevice('video', event.target.value));
$('micSelect').addEventListener('change', (event) => changeDevice('audio', event.target.value));

$('inviteBtn').addEventListener('click', openInvite);
$('invitePeopleBtn').addEventListener('click', openInvite);
$('closeInviteBtn').addEventListener('click', closeModals);
$('closeSettingsBtn').addEventListener('click', closeModals);
$('copyInviteBtn').addEventListener('click', copyInvite);
$('shareInviteBtn').addEventListener('click', shareInvite);

$('chatForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = $('chatInput');
  const text = input.value.trim();
  if (!text || !state.socket || !state.socket.connected) return;
  state.socket.emit('chat-message', text);
  input.value = '';
});

document.addEventListener('click', (event) => {
  if (event.target === $('inviteModal') || event.target === $('settingsModal')) closeModals();
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  closeModals();
  $('chatPanel').classList.add('hidden');
  $('peoplePanel').classList.add('hidden');
  updateControls();
});

window.addEventListener('popstate', () => {
  if (state.inRoom && !getRoomFromUrl()) leaveRoom();
});

const initialRoom = getRoomFromUrl();
if (initialRoom) {
  $('joinInput').value = initialRoom;
  if (state.nameSaved) $('homeName').value = state.nameSaved;
  else $('homeName').focus();
} else {
  $('homeName').value = state.nameSaved;
}
