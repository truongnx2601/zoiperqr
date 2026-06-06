import { useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

export default function App() {
  const [sipId, setSipId] = useState("");
  const [password, setPassword] = useState("");
  const [server, setServer] = useState("");
  const [transport, setTransport] = useState("0");
  const [qrUrl, setQrUrl] = useState("");

  const qrRef = useRef(null);

  async function createSip() {
    if (!sipId || !password || !server) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }
    const res = await fetch("https://zoiper-be.onrender.com/api/sip/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sipId,
        password,
        server,
        transport
      })
    });

    const data = await res.json();
    setQrUrl(data.qrUrl);
  }

  function downloadQR() {
    const canvas = qrRef.current.querySelector("canvas");
    const url = canvas.toDataURL("image/png");

    const a = document.createElement("a");
    a.href = url;
    a.download = `VNVC-${sipId}.png`;
    a.click();
  }

  return (
    <div>
      <div style={{ padding: 20 }}>
        <input placeholder="SIP ID" onChange={e => setSipId(e.target.value)} required/>
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} required/>
        <input placeholder="Server" onChange={e => setServer(e.target.value)} required/>

        <select onChange={(e) => setTransport(e.target.value)} value={transport}>
          <option value="0">UDP</option>
          <option value="1">TCP</option>
          <option value="2">TLS</option>
        </select>
      
        <button onClick={createSip}>Create QR</button>
      </div>
      <div>
        {qrUrl && (
          <div
            ref={qrRef}
            style={{
              marginTop: 20,
              padding: 20,
              background: "#f5f5f5",
              borderRadius: 12,
              display: "inline-block",
              textAlign: "center"
            }}
          >
            <QRCodeCanvas
              value={qrUrl}
              size={300}
              includeMargin={true}
              bgColor="#ffffff"
              fgColor="#000000"
              level="H"
            />

            <div style={{ marginTop: 10 }}>
              <button onClick={downloadQR}>
                Download QR
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}