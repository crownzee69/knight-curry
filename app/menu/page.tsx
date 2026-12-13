import { redirect } from 'next/navigation';

export default function MenuPage() {
  // Redirect to default valid category page
  redirect('/menu/platters');
}

