import Navbar from "../../components/navbar"; 

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      
      <Navbar />
      

      <main>
        {children}
      </main>
    </section>
  );
}