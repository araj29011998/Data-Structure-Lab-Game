/**
 * ==========================================================================
 * STACK DATA STRUCTURE VISUALIZER - SYSTEM OPERATIONS ENGINE
 * ==========================================================================
 * This engine manages the LIFO (Last In, First Out) stack registers, 
 * synchronized UI renders, retro synthesized audio feedback, and log output.
 * Designed for computer science educators, students, and system operators.
 */

// --- 1. CORE SYSTEM STATE ---
let stack = [];               // The array representing our stack database
const maxCapacity = 5;         // LIFO buffer limit as requested
let audioEnabled = true;       // State for retro synthesized sounds

// Map containing styling details for each disk value for rendering the visual stack blocks
const chipConfig = {
  "4": { hex: "0x04", colorClass: "color-1", rgb: "0, 243, 255" },
  "7": { hex: "0x07", colorClass: "color-2", rgb: "255, 0, 127" },
  "2": { hex: "0x02", colorClass: "color-3", rgb: "57, 255, 20" },
  "9": { hex: "0x09", colorClass: "color-4", rgb: "255, 238, 0" },
  "5": { hex: "0x05", colorClass: "color-5", rgb: "160, 32, 240" },
  "3": { hex: "0x03", colorClass: "color-6", rgb: "255, 85, 0" }
};

// --- 2. RETRO SYNTHESIZER SOUND ENGINE (Web Audio API) ---
let audioCtx = null;

/**
 * Initializes the audio context on first user interaction.
 * Browsers block audio until a user interaction (click) occurs.
 */
function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
}

/**
 * Plays a custom synthesized sound based on the system event.
 * @param {string} type - The event type: 'push', 'pop', 'peek', 'clear', 'error'
 */
function playSynthSound(type) {
  if (!audioEnabled) return;
  
  try {
    initAudio();
    if (!audioCtx || audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    const now = audioCtx.currentTime;

    switch (type) {
      case 'push':
        // High-pitched retro blip rising in frequency
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.15);
        gainNode.gain.setValueAtTime(0.1, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
        break;
        
      case 'pop':
        // Descending slide sound simulating vacuum decompression
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.25);
        gainNode.gain.setValueAtTime(0.08, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
        break;
        
      case 'peek':
        // Sophisticated science dual chime
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(587.33, now); // D5 chord
        osc.frequency.setValueAtTime(880, now + 0.08); // A5 chord
        gainNode.gain.setValueAtTime(0.12, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
        break;
        
      case 'clear':
        // Computer power-down sequence sweep
        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.linearRampToValueAtTime(50, now + 0.4);
        gainNode.gain.setValueAtTime(0.1, now);
        gainNode.gain.linearRampToValueAtTime(0.01, now + 0.4);
        osc.start(now);
        osc.stop(now + 0.4);
        break;
        
      case 'error':
        // Low metallic alarm buzz with pitch frequency modulation
        osc.type = 'square';
        osc.frequency.setValueAtTime(120, now);
        osc.frequency.setValueAtTime(100, now + 0.08);
        osc.frequency.setValueAtTime(120, now + 0.16);
        gainNode.gain.setValueAtTime(0.15, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
        break;
    }
  } catch (err) {
    console.warn("Web Audio API not supported or blocked by security policies", err);
  }
}

// --- 3. CORE STACK MATHEMATICS ---

/**
 * Calculates the current minimum element in the stack.
 * @returns {number|string} Minimum value or 'NULL' if empty
 */
function getMinValue() {
  if (stack.length === 0) return "NULL";
  return Math.min(...stack);
}

/**
 * Calculates the current maximum element in the stack.
 * @returns {number|string} Maximum value or 'NULL' if empty
 */
function getMaxValue() {
  if (stack.length === 0) return "NULL";
  return Math.max(...stack);
}

// --- 4. TERMINAL LOGGER ---

/**
 * Outputs a formatted line to the virtual scrolling terminal log.
 * @param {string} text - The log message text
 * @param {string} type - 'system' | 'push' | 'pop' | 'peek' | 'error'
 */
function logToTerminal(text, type = 'system') {
  const terminalLog = document.getElementById("terminalLog");
  if (!terminalLog) return;

  const timestamp = new Date();
  const timeStr = `${String(timestamp.getHours()).padStart(2, '0')}:${String(timestamp.getMinutes()).padStart(2, '0')}:${String(timestamp.getSeconds()).padStart(2, '0')}.${String(timestamp.getMilliseconds()).padStart(3, '0')}`;
  
  const logLine = document.createElement("div");
  logLine.className = `log-line ${type}-msg`;
  logLine.innerHTML = `[${timeStr}] &gt; <span class="log-payload">${text}</span>`;
  
  terminalLog.appendChild(logLine);
  
  // Auto-scroll to the bottom of the log
  terminalLog.scrollTop = terminalLog.scrollHeight;
}

// --- 5. ALERTS AND SYSTEM OVERLAYS (GLITCH MODAL) ---

/**
 * Triggers a temporary screen shake and shows a cyber system alert overlay.
 * @param {string} headerTitle - Title text of the alert dialog
 * @param {string} messageBody - Core text of the warning message
 */
function triggerSystemAlert(headerTitle, messageBody) {
  playSynthSound('error');
  
  const modal = document.getElementById("sysNotification");
  const notifHeader = document.getElementById("notifHeader");
  const notifBody = document.getElementById("notifBody");
  const container = document.getElementById("mainContainer");
  
  if (modal && notifHeader && notifBody) {
    notifHeader.textContent = `[ALERT: ${headerTitle}]`;
    notifBody.textContent = messageBody;
    modal.classList.add("show-modal");
  }

  // Trigger visual screen tearing/shaking effect on body
  document.body.classList.add("screen-shake-effect");
  setTimeout(() => {
    document.body.classList.remove("screen-shake-effect");
  }, 450);
}

// --- 6. USER INTERFACE SYNCHRONIZATION ---

/**
 * Refreshes all statistics, active indicators, available chips, and the capacity bar in the DOM.
 */
function updateUI() {
  const size = stack.length;
  const topElement = size > 0 ? stack[size - 1] : "NULL";
  
  // Update Live Telemetry HUD values
  document.getElementById("statArray").textContent = size > 0 ? `[ ${stack.join(", ")} ]` : "[ ]";
  document.getElementById("statTop").textContent = topElement;
  document.getElementById("statSize").textContent = `${size} / ${maxCapacity}`;
  document.getElementById("statMin").textContent = getMinValue();
  document.getElementById("statMax").textContent = getMaxValue();
  
  const isEmpty = size === 0;
  const isFull = size === maxCapacity;

  // Update isEmpty status text and CSS indicator colors
  const emptyVal = document.getElementById("statIsEmpty");
  emptyVal.textContent = isEmpty ? "TRUE" : "FALSE";
  emptyVal.className = `stat-value font-mono ${isEmpty ? 'active-status' : 'inactive-status'}`;

  // Update isFull status text and CSS indicator colors
  const fullVal = document.getElementById("statIsFull");
  fullVal.textContent = isFull ? "TRUE" : "FALSE";
  fullVal.className = `stat-value font-mono ${isFull ? 'active-status' : 'inactive-status'}`;

  // Toggle "Empty Chamber" placeholder label in the center of the stack container
  const emptyLabel = document.getElementById("emptyLabel");
  if (emptyLabel) {
    emptyLabel.style.display = isEmpty ? "block" : "none";
  }

  // Sync available chips disabled states
  // If a chip value is in our stack, we disable it in the loaders rack
  for (let val in chipConfig) {
    const chipBtn = document.getElementById(`chip-${val}`);
    if (chipBtn) {
      if (stack.includes(parseInt(val))) {
        chipBtn.disabled = true;
      } else {
        chipBtn.disabled = false;
      }
    }
  }

  // Sync Capacity Gauge Progress blocks
  const gaugeCells = document.querySelectorAll(".gauge-cell");
  gaugeCells.forEach((cell, idx) => {
    cell.classList.remove("active-fill", "full-alert");
    if (idx < size) {
      if (isFull) {
        cell.classList.add("full-alert");
      } else {
        cell.classList.add("active-fill");
      }
    }
  });
}

/**
 * Completely renders the stack buffer slots in the visual column container.
 */
function renderStackChamber() {
  // Clear all chamber slots and render empty placeholders or active disk contents
  for (let i = 0; i < maxCapacity; i++) {
    const slotContentContainer = document.querySelector(`#slot-${i} .slot-content`);
    if (!slotContentContainer) continue;
    
    // Clear previous slot content
    slotContentContainer.innerHTML = "";

    // If an item exists at this index in our stack, render its visual representation
    if (i < stack.length) {
      const val = stack[i];
      const config = chipConfig[val];
      const isTop = (i === stack.length - 1);

      const block = document.createElement("div");
      block.className = `stack-item-block`;
      block.style.setProperty("--accent-color", config.colorClass === "color-1" ? "var(--color-rose)" : 
                                                config.colorClass === "color-2" ? "var(--color-amber)" :
                                                config.colorClass === "color-3" ? "var(--color-emerald)" :
                                                config.colorClass === "color-4" ? "var(--color-blue)" :
                                                config.colorClass === "color-5" ? "var(--color-indigo)" : "var(--color-purple)");
      block.style.setProperty("--accent-rgb", config.rgb);
      
      // Inject internal visual layout
      block.innerHTML = `
        <div class="block-left">
          <span class="block-hex">${config.hex}</span>
          <span class="block-value">${val}</span>
        </div>
        <div class="block-lbl">SECTOR</div>
        ${isTop ? `<div class="block-top-marker">TOP</div>` : ""}
      `;
      
      slotContentContainer.appendChild(block);
    }
  }
  
  // Refresh HUD and button statuses
  updateUI();
}

// --- 7. STACK ACTION TRIGGERS ---

/**
 * Executes a PUSH operation into the stack array and plays insertion visual animations.
 * @param {number} val - The integer value to push
 */
function pushToStack(val) {
  // Check boundary condition: STACK OVERFLOW
  if (stack.length >= maxCapacity) {
    logToTerminal(`FAIL PUSH ${val}: BUFFER OVERFLOW LIMIT DETECTED.`, 'error');
    triggerSystemAlert("STACK_OVERFLOW", `Cannot push value ${val}. The system stack buffer has reached its maximum capacity of ${maxCapacity} elements.`);
    return;
  }

  // Sound cue
  playSynthSound('push');

  // Push element onto the local data structure array
  stack.push(val);

  // Print execution log
  logToTerminal(`PUSHED sector value ${val} into local stack index ${stack.length - 1}.`, 'push');

  // Re-render visual stack slots
  renderStackChamber();
}

/**
 * Executes a POP operation, evacuating the top boundary stack element with transitional visual animations.
 */
function popFromStack() {
  // Check boundary condition: STACK UNDERFLOW
  if (stack.length === 0) {
    logToTerminal("FAIL POP: BUFFER UNDERFLOW DETECTED. NO REGISTERS AVAILABLE.", 'error');
    triggerSystemAlert("STACK_UNDERFLOW", "Cannot execute pop instruction. The system stack is empty, and there are no elements to extract.");
    return;
  }

  // Identify top element slot index
  const topIndex = stack.length - 1;
  const poppedValue = stack[topIndex];
  
  // Disable POP button temporarily to prevent rapid clicking from breaking pop animations
  const btnPop = document.getElementById("btnPop");
  if (btnPop) btnPop.disabled = true;

  // Add the "popping" shoot-out animation class to the top block
  const topBlock = document.querySelector(`#slot-${topIndex} .stack-item-block`);
  if (topBlock) {
    topBlock.classList.add("popping");
  }

  // Play suction pop sound
  playSynthSound('pop');

  // Wait for POP shooting animation (350ms) before changing array states
  setTimeout(() => {
    // Evacuate top element from stack array
    stack.pop();
    
    // Log action to console
    logToTerminal(`POPPED sector value ${poppedValue} from stack index ${topIndex}. Element destroyed.`, 'pop');
    
    // Render the updated container
    renderStackChamber();

    // Re-enable POP button
    if (btnPop) btnPop.disabled = false;
  }, 350);
}

/**
 * Peeks at the top element in the stack without mutating the structure, adding a glow animation in the UI.
 */
function peekStack() {
  // Check boundary condition: STACK UNDERFLOW
  if (stack.length === 0) {
    logToTerminal("FAIL PEEK: BUFFER IS EMPTY. NO TOP INDEX RECORDED.", 'error');
    triggerSystemAlert("STACK_UNDERFLOW", "Cannot peek top element. The stack has 0 segments loaded.");
    return;
  }

  const topIndex = stack.length - 1;
  const topValue = stack[topIndex];

  // Play chime sound
  playSynthSound('peek');

  // Add flashing peek class to the top element for visual highlight
  const topBlock = document.querySelector(`#slot-${topIndex} .stack-item-block`);
  if (topBlock) {
    topBlock.classList.add("peeking");
    
    // Remote peeking highlight class after a short duration
    setTimeout(() => {
      topBlock.classList.remove("peeking");
    }, 1500);
  }

  // Print action logs
  logToTerminal(`PEEK QUERY: Top boundary element is ${topValue} at local slot index ${topIndex}.`, 'peek');
}

/**
 * Resets the entire stack array, clearing all buffers, and playing reset visual animations.
 */
function clearStackBuffer() {
  if (stack.length === 0) {
    logToTerminal("CLEAR_BUFFER: System already completely clear.", 'system');
    return;
  }

  playSynthSound('clear');
  stack = [];
  logToTerminal("CLEAR_BUFFER: Flushed all elements from stack registers.", 'system');
  renderStackChamber();
}

/**
 * Restores all chips in the loader rack to their standard interactive state.
 */
function reloadDisks() {
  playSynthSound('clear');
  
  // Restores all chips by clearing stack
  stack = [];
  logToTerminal("RELOAD_CHIPS: Resetting all data sector blocks to rack. Buffer cleared.", 'system');
  renderStackChamber();
}

// --- 8. SYSTEM INITIALIZATION & EVENT LISTENERS ---

document.addEventListener("DOMContentLoaded", () => {
  
  // 1. Hook Chip Loader click triggers
  document.getElementById("chipsRack").addEventListener("click", (e) => {
    const chipBtn = e.target.closest(".sector-chip");
    if (!chipBtn) return;
    
    // Extract numerical value of clicked chip
    const val = parseInt(chipBtn.getAttribute("data-val"));
    if (!isNaN(val)) {
      pushToStack(val);
    }
  });

  // 2. Hook Console Controller Buttons
  document.getElementById("btnPop").addEventListener("click", () => {
    popFromStack();
  });

  document.getElementById("btnPeek").addEventListener("click", () => {
    peekStack();
  });

  document.getElementById("btnClear").addEventListener("click", () => {
    clearStackBuffer();
  });

  document.getElementById("btnReset").addEventListener("click", () => {
    reloadDisks();
  });

  // 3. Hook Virtual Dialog Dismiss
  document.getElementById("notifClose").addEventListener("click", () => {
    const modal = document.getElementById("sysNotification");
    if (modal) {
      modal.classList.remove("show-modal");
    }
  });

  // 4. Hook Extra Visual Toggle Switches
  
  // CRT Scanlines switch
  const toggleCrt = document.getElementById("toggleCrt");
  const crtStatus = document.getElementById("crtStatus");
  toggleCrt.addEventListener("click", () => {
    document.body.classList.toggle("crt");
    const active = document.body.classList.contains("crt");
    crtStatus.textContent = active ? "ON" : "OFF";
    crtStatus.className = `status-indicator ${active ? 'active' : 'inactive'}`;
    logToTerminal(`CRT Scanline filter configured: ${active ? 'ENABLED' : 'DISABLED'}.`, 'system');
  });

  // Animated Grid Background switch
  const toggleMatrix = document.getElementById("toggleMatrix");
  const matrixStatus = document.getElementById("matrixStatus");
  const gridBg = document.getElementById("gridBg");
  toggleMatrix.addEventListener("click", () => {
    const active = gridBg.style.display !== "none";
    if (active) {
      gridBg.style.display = "none";
      matrixStatus.textContent = "OFF";
      matrixStatus.className = "status-indicator inactive";
    } else {
      gridBg.style.display = "block";
      matrixStatus.textContent = "ON";
      matrixStatus.className = "status-indicator active";
    }
    logToTerminal(`Animated matrix background config: ${!active ? 'ENABLED' : 'DISABLED'}.`, 'system');
  });

  // Clear log screen button
  document.getElementById("btnClearLog").addEventListener("click", () => {
    const terminalLog = document.getElementById("terminalLog");
    if (terminalLog) {
      terminalLog.innerHTML = `<div class="log-line system-msg">[SYSTEM] Command line buffer flushed. Ready.</div>`;
    }
  });

  // 5. Initialize Live Clock segment in top rail
  setInterval(() => {
    const now = new Date();
    const utcString = now.toISOString().replace('T', ' ').substring(0, 19) + " UTC";
    const clockEl = document.getElementById("liveClock");
    if (clockEl) {
      clockEl.textContent = utcString;
    }
  }, 1000);

  // Initialize UI display with empty states
  renderStackChamber();
  
  // Log startup message
  logToTerminal("Stack visualizer server core successfully booted.", "system");
  logToTerminal("Audio engine active. Awaiting user telemetry...", "system");
});
