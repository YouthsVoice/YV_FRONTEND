import DonationForm from '@/components/donate/DonationForm'
import { getDonationEvents } from "@/lib/api/event";

export const dynamic = 'force-dynamic';



export default async function DonatePage() {
  const events = await getDonationEvents();
  return (
    <>
      <DonationForm  events={events}/>
    </>
  )
}
