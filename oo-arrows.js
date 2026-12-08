"use strict";

window.ooArrows = (() => {
  const {key} = window.bananaCurriculum;
  const sounds = window.ooPhonemes;

  function badge(sound, content, visible = true) {
    const root = document.createElement("span");
    root.className = "oo-badge";
    root.dataset.ooSound = sound;
    root.classList.toggle("oo-visible", visible);
    const letters = document.createElement("span");
    letters.className = "oo-highlight";
    letters.append(content);
    const arrow = document.createElement("span");
    arrow.className = "oo-arrow";
    arrow.setAttribute("aria-hidden", "true");
    root.append(arrow, letters);
    return root;
  }

  function word(container, text, visible = false) {
    const sound = sounds[key(text)];
    if (!sound) {
      container.textContent = text;
      return null;
    }
    const start = text.toLowerCase().indexOf("oo");
    if (start < 0) throw new Error("Missing OO in phonetic manifest word: " + text);
    const cue = badge(sound, text.slice(start, start + 2), visible);
    container.replaceChildren(text.slice(0, start), cue, text.slice(start + 2));
    return cue;
  }

  async function play(playClip, clip, cue, {whole = false, onPlaying} = {}) {
    if (!cue) return playClip(clip, onPlaying);
    try {
      return await playClip(clip, event => {
        const duration = event?.currentTarget?.duration;
        if (!whole && Number.isFinite(duration)) cue.style.setProperty("--oo-duration", duration + "s");
        cue.classList.add("oo-playing", whole ? "oo-word-playing" : "oo-phoneme-playing");
        onPlaying?.(event);
      });
    } finally {
      cue.classList.remove("oo-playing", "oo-word-playing", "oo-phoneme-playing");
      cue.style.removeProperty("--oo-duration");
    }
  }

  return {badge, word, play};
})();
