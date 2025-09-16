const passwordInput = document.querySelector('#password');
document.querySelector('#verify').addEventListener('click', async () => {
    const textBuf = new TextEncoder().encode(passwordInput.value);
    const hashBuf = await crypto.subtle.digest('SHA-256', textBuf);
    const hashArray = Array.from(new Uint8Array(hashBuf));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, 0)).join('');

    if (hashHex == '6586bc035202dff98a67b814aca615e613cbbfae8ffa8f4a475da0faef079c9d') {
        alert('Password is correct!');
    } else {
        alert('Password is incorrect!');
    }
})