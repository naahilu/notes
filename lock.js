// Unscrambles data.js with the typed phrase. Nothing is stored.

(() => {
    const form = document.getElementById("lock");
    const input = document.getElementById("phrase");
    const button = form.querySelector("button");
    const message = document.getElementById("message");
    const bytes = (text) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0));

    if (!window.SEALED) {
        message.textContent = "Nothing here yet.";
        button.disabled = true;
        return;
    }

    // capitals and extra spaces don't matter (build.mjs does the same)
    const tidy = (phrase) => phrase.normalize("NFC").trim().toLowerCase().replace(/\s+/g, " ");

    const unseal = async (phrase) => {
        const { salt, iv, rounds, data } = window.SEALED;
        const material = await crypto.subtle.importKey(
            "raw", new TextEncoder().encode(tidy(phrase)), "PBKDF2", false, ["deriveKey"]);
        const key = await crypto.subtle.deriveKey(
            { name: "PBKDF2", hash: "SHA-256", salt: bytes(salt), iterations: rounds },
            material, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
        const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes(iv) }, key, bytes(data));
        return JSON.parse(new TextDecoder().decode(plain));
    };

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        button.disabled = true;
        message.textContent = "Opening…";

        let page;
        try {
            page = await unseal(input.value);
        } catch {
            message.textContent = "That's not it. Try again.";
            button.disabled = false;
            input.select();
            return;
        }

        const style = document.createElement("style");
        style.textContent = page.css;
        document.head.append(style);
        document.getElementById("lock-style").remove();
        form.remove();
        document.body.insertAdjacentHTML("afterbegin", page.html);
        const script = document.createElement("script");
        script.textContent = page.js;
        document.body.append(script);
    });
})();
