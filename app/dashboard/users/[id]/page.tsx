interface UserDetailsProps {
  params: Promise<{ id: string }>;
}

export default async function UserDetails({ params }: UserDetailsProps) {
  const { id } = await params;

  return (
    <div>
      <h1>User Details</h1>
      <p>User ID: <b>{id}</b></p>
      <p>Role: Customer</p>
      <p>Status: Active</p>
      <br />
      <a href="/dashboard">Back to Dashboard</a>
    </div>
  );
}