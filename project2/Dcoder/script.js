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
  const STEP_AFTER = 3; // Rotor steps after 3 characters (change this number as needed)
  let plugboardMap = {};

  // Plugboard functions
  function updatePlugboardMap() {
    const newMap = {};
    const usedLetters = new Set();
    let isValid = true;

    document.querySelectorAll('.plugboard-pair').forEach(pair => {
      const inputs = pair.querySelectorAll('input');
      const val1 = inputs[0].value.toUpperCase();
      const val2 = inputs[1].value.toUpperCase();

      if (val1 && val2) {
        if (!alphabet.includes(val1) || !alphabet.includes(val2) ||
            val1 === val2 || usedLetters.has(val1) || usedLetters.has(val2)) {
          pair.style.border = "1px solid #ff5555";
          isValid = false;
        } else {
          newMap[val1] = val2;
          newMap[val2] = val1;
          // Case-sensitive mappings
          newMap[val1.toLowerCase()] = val2.toLowerCase();
          newMap[val2.toLowerCase()] = val1.toLowerCase();
          pair.style.border = "1px solid #64ffda";
        }
      } else {
        pair.style.border = "1px solid rgba(100, 255, 218, 0.3)";
      }
    });

    if (isValid) plugboardMap = newMap;
    return isValid;
  }

  function addPlugboardPair() {
    const pairDiv = document.createElement("div");
    pairDiv.className = "plugboard-pair";
    pairDiv.innerHTML = `
      <input type="text" maxlength="1" class="plug-input" placeholder="A">
      <span>↔</span>
      <input type="text" maxlength="1" class="plug-input" placeholder="B">
    `;
    document.getElementById("plugboard-pairs").appendChild(pairDiv);
  }

  function decodeChar(char, rotor, rotorPos) {
    const upperChar = char.toUpperCase();
    if (!alphabet.includes(upperChar)) return char;

    // Plugboard in (case-sensitive)
    let processedChar = plugboardMap[char] || char;
    
    // Rotor transformation (always uppercase)
    const inputPos = (alphabet.indexOf(processedChar.toUpperCase()) + rotorPos) % 26;
    const rotorChar = alphabet[inputPos];
    const outputPos = (rotor.indexOf(rotorChar) - rotorPos + 26) % 26;
    processedChar = alphabet[outputPos];
    
    // Plugboard out (case-sensitive)
    processedChar = plugboardMap[processedChar] || 
                   plugboardMap[processedChar.toLowerCase()] || 
                   processedChar;
    
    return (char === upperChar) ? processedChar : processedChar.toLowerCase();
  }

  // Initialize decoder with rotor stepping
  document.getElementById("add-pair").addEventListener("click", addPlugboardPair);
  document.getElementById("decodeBtn").addEventListener("click", function() {
    try {
      const rotorType = document.getElementById("rotor").value;
      const startPos = document.getElementById("position").value.toUpperCase();
      const encryptedMsg = document.getElementById("encryptedMsg").value;
      
      if (!updatePlugboardMap()) {
        throw new Error("Invalid plugboard settings");
      }

      let rotorPos = alphabet.indexOf(startPos);
      let decodedMsg = "";
      let charCount = 0;

      for (let i = 0; i < encryptedMsg.length; i++) {
        decodedMsg += decodeChar(encryptedMsg[i], rotors[rotorType], rotorPos);
        
        // Rotor stepping logic
        if (++charCount >= STEP_AFTER) {
          rotorPos = (rotorPos + 1) % 26;
          charCount = 0;
        }
      }

      document.getElementById("decodedMsg").textContent = decodedMsg;
    } catch (error) {
      document.getElementById("decodedMsg").textContent = "DECODE ERROR";
      console.error("Decoding failed:", error);
    }
  });

  // Add initial pair
  addPlugboardPair();
});