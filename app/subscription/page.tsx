import { PricingTable } from "@clerk/nextjs";

export const dynamic = 'force-dynamic';

const Subscription = () => {
  return (
    <main>
      <PricingTable />
    </main>
  );
};

export default Subscription;
