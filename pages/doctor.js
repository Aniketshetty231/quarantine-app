import { db } from "../lib/firebase";
import { collection, addDoc } from "firebase/firestore";

export default function Doctor() {

  const markVisit = async () => {
    await addDoc(collection(db, "visits"), {
      patientId: "P001",
      doctorVisited: true,
      date: new Date().toISOString().slice(0, 10),
    });

    alert("Doctor visit recorded");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Doctor Panel</h1>
      <button onClick={markVisit}>Mark Visit for Patient P001</button>
    </div>
  );
}
