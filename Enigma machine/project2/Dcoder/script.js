document.addEventListener('DOMContentLoaded', function() {
  // Rotor configurations (6 rotors)
  const rotors = {
    I: "EKMFLGDQVZNTOWYHXUSPAIBRCJ",
    II: "AJDKSIRUXBLHWTMCQGZNPYFVOE",
    III: "BDFHJLCPRTXVZNYEIWGAKMUSQO",
    IV: "ESOVPZJAYQUIRHXLNFTGKDCMWB",
    V: "VZBRGITYUPSDNHLXAWMJQOFECK",
    VI: "JPGVOUMFYQBENHZRDKASXLICTW"
  };

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let plugboardMap = {};

  // Plugboard functions
  function updatePlugboardMap() {
    const newMap = {};
    const usedLetters = new Set();
    let hasError = false;

    document.querySelectorAll('.plugboard-pair').forEach(pair => {
      const inputA = pair.querySelector('.plug-a').value.toUpperCase();
      const inputB = pair.querySelector('.plug-b').value.toUpperCase();

      if (inputA && inputB) {
        if (!alphabet.includes(inputA) || !alphabet.includes(inputB) ||
            inputA === inputB || usedLetters.has(inputA) || usedLetters.has(inputB)) {
          pair.style.border = "1px solid red";
          hasError = true;
          return;
        }
        newMap[inputA] = inputB;
        newMap[inputB] = inputA;
        usedLetters.add(inputA).add(inputB);
        pair.style.border = "";
      } else if (inputA || inputB) {
        pair.style.border = "1px solid orange";
        hasError = true;
      } else {
        pair.style.border = "";
      }
    });

    if (!hasError) plugboardMap = newMap;
  }

  function addPlugboardPair() {
    const pairDiv = document.createElement("div");
    pairDiv.className = "plugboard-pair";
    
    ['A', 'B'].forEach((type, i) => {
      const input = document.createElement("input");
      input.type = "text";
      input.maxLength = 1;
      input.className = `plug-${type.toLowerCase()}`;
      input.placeholder = type;
      input.addEventListener("input", updatePlugboardMap);
      if (i === 0) input.focus();
      pairDiv.appendChild(input);
      if (i === 0) pairDiv.appendChild(document.createTextNode(" ↔ "));
    });

    document.getElementById("plugboard-pairs").appendChild(pairDiv);
    updatePlugboardMap();
  }

  function decodeChar(char, rotor, rotorPos) {
    const upperChar = char.toUpperCase();
    if (!alphabet.includes(upperChar)) return char;

    // Plugboard in
    let processedChar = plugboardMap[upperChar] || upperChar;

    // Rotor processing
    const inputPos = (alphabet.indexOf(processedChar) + rotorPos) % 26;
    const rotorChar = alphabet[inputPos];
    const rotorOutputPos = rotor.indexOf(rotorChar);
    let decodedPos = (rotorOutputPos - rotorPos + 26) % 26;
    let decodedChar = alphabet[decodedPos];

    // Plugboard out
    decodedChar = plugboardMap[decodedChar] || decodedChar;

    return (char === upperChar) ? decodedChar : decodedChar.toLowerCase();
  }

  // Initialize decoder
  document.getElementById("add-pair").addEventListener("click", addPlugboardPair);
  document.getElementById("decodeBtn").addEventListener("click", function() {
    try {
      const rotorType = document.getElementById("rotor").value;
      const startPos = document.getElementById("position").value.toUpperCase();
      const encryptedMsg = document.getElementById("encryptedMsg").value;
      const stepAfter = parseInt(document.getElementById("stepAfter").value) || 1;

      if (!/^[A-Za-z]$/.test(startPos)) {
        alert("Starting position must be a single letter (A-Z)");
        return;
      }

      let rotorPos = alphabet.indexOf(startPos);
      let decodedMsg = "";
      let charCount = 0;

      for (let i = 0; i < encryptedMsg.length; i++) {
        decodedMsg += decodeChar(encryptedMsg[i], rotors[rotorType], rotorPos);
        
        charCount++;
        if (charCount >= stepAfter) {
          rotorPos = (rotorPos + 1) % 26;
          charCount = 0;
        }
      }

      document.getElementById("decodedMsg").textContent = decodedMsg;
    } catch (error) {
      console.error("Decoding error:", error);
      alert("Error during decoding. Check console for details.");
    }
  });

  // Add initial pair
  addPlugboardPair();
});