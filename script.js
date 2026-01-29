 /* --- Logic for Image to Data Link --- */
        function convertImage() {
            const input = document.getElementById('imageInput');
            const output = document.getElementById('base64Output');
            const resultDiv = document.getElementById('imageResult');

            if (input.files && input.files[0]) {
                const reader = new FileReader();
                
                reader.onload = function(e) {
                    output.value = e.target.result;
                    resultDiv.classList.remove('hidden');
                }
                
                reader.readAsDataURL(input.files[0]);
            } else {
                alert("Please select an image file first.");
            }
        }

        function copyToClipboard() {
            const copyText = document.getElementById("base64Output");
            copyText.select();
            copyText.setSelectionRange(0, 99999); /* For mobile devices */
            navigator.clipboard.writeText(copyText.value).then(() => {
                alert("Copied to clipboard!");
            });
        }

        /* --- Logic for Link to QR Code --- */
        let qrcodeObj = null;

        function generateQR() {
            const text = document.getElementById("qrInput").value;
            const qrContainer = document.getElementById("qrcode");

            if (!text) {
                alert("Please enter a link or text.");
                return;
            }

            // Clear previous QR code
            qrContainer.innerHTML = "";

            // Generate new QR Code
            // We use the library included in the <head>
            qrcodeObj = new QRCode(qrContainer, {
                text: text,
                width: 128,
                height: 128,
                colorDark : "#000000",
                colorLight : "#ffffff",
                correctLevel : QRCode.CorrectLevel.H
            });
        }
