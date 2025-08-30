import Link from "next/link";

export default function DashboardNav() {
  return (
    <nav className="flex w-screen justify-center gap-24 h-[30%] items-center">
      <Link href={`/dashboard/pending`} className="hover:text-gray-500">
        Pending Deployments
      </Link>
      <Link href={`/dashboard/new`} className="hover:text-gray-500">
        New Deployment
      </Link>
      <Link href={`/dashboard/deployments`} className="hover:text-gray-500">
        Your Deployments
      </Link>
    </nav>
  );
}
