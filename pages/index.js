import Link from "next/link";

export default function Home() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Quarantine Facility App</h1>
      <br/>
      <Link href="/nurse">Go to Nurse Panel</Link><br/><br/>
      <Link href="/doctor">Go to Doctor Panel</Link><br/><br/>
      <Link href="/admin">Go to Admin Panel</Link>
    </div>
  );
}

