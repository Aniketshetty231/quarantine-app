import { useState } from "react";
import { db } from "../lib/firebase";
import { collection, addDoc } from "firebase/firestore";

export default function Nurse() {
  const [patientId, setPatientId] = useState("");
  const [temp, setTemp] = useState("");

  const submitTemp = async () => {
    if (!patientId || !temp) return alert("Enter data");

    await addDoc(collection(db, "temperature_logs"), {
      patientId,
      temperature: parseFloat(temp),
      fever: parseFloat(temp) > 99.5,
      date: new Date().toISOString().slice(0, 10),
    });

    alert("Temperature recorded");
    setPatientId("");
    setTemp("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Nurse Panel</h1>
      <input placeholder="Patient ID" value={patientId}
        onChange={e => setPatientId(e.target.value)} /><br/><br/>
      <input placeholder="Temperature" value={temp}
        onChange={e => setTemp(e.target.value)} /><br/><br/>
      <button onClick={submitTemp}>Record Temperature</button>
    </div>
  );
}
