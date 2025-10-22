const obfuscatedCodes = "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";

const secretKey = "S0FT-V4ULT::H4K3R::TOOLS";

const decodePayload = (payload, key) => {
  const binary = atob(payload);
  const keyBytes = [...key].map((char) => char.charCodeAt(0));
  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i) ^ keyBytes[i % keyBytes.length];
  }

  const decoded = new TextDecoder().decode(bytes);
  return JSON.parse(decoded);
};

const createCodeIterator = (codes) => {
  const pool = [...codes];
  crypto.getRandomValues(new Uint32Array(pool.length)).forEach((rand, index) => {
    const swapIndex = rand % (index + 1);
    [pool[index], pool[swapIndex]] = [pool[swapIndex], pool[index]];
  });

  let cursor = 0;
  return () => {
    if (cursor >= pool.length) {
      return null;
    }

    const value = pool[cursor];
    cursor += 1;
    return value;
  };
};

const inviteCodes = decodePayload(obfuscatedCodes, secretKey);
const nextCode = createCodeIterator(inviteCodes);

const outputEl = document.querySelector("#code-output");
const cardEl = document.querySelector(".code-display");
const buttonEl = document.querySelector("#generate-btn");

const flashActiveState = () => {
  cardEl.classList.add("is-active");
  setTimeout(() => cardEl.classList.remove("is-active"), 320);
};

const animateCode = (code) => {
  outputEl.textContent = code;
  flashActiveState();
};

const handleGenerate = () => {
  const code = nextCode();

  if (!code) {
    outputEl.textContent = "Vault exhausted";
    buttonEl.disabled = true;
    buttonEl.textContent = "All codes used";
    return;
  }

  animateCode(code);
};

buttonEl.addEventListener("click", handleGenerate);

// Lightweight friction to discourage scraping
document.addEventListener("contextmenu", (event) => event.preventDefault());
document.addEventListener("keydown", (event) => {
  const forbidden = [
    event.key === "F12",
    event.key === "I" && event.ctrlKey && (event.shiftKey || event.metaKey),
    event.key === "J" && event.ctrlKey && (event.shiftKey || event.metaKey),
    event.key === "S" && (event.ctrlKey || event.metaKey),
  ];

  if (forbidden.some(Boolean)) {
    event.preventDefault();
    event.stopPropagation();
  }
});

window.addEventListener("load", () => {
  buttonEl.focus({ preventScroll: true });
});

