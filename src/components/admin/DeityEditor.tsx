"use client";
import { supabase } from '@/lib/supabase';

export default function DeityEditor({ deity }: { deity: any }) {
  const handleUpdate = async (formData: FormData) => {
    const updates = {
      name: formData.get('name'),
      aarti_time: formData.get('time'),
      description: formData.get('description'),
    };
    const { error } = await supabase.from('deities').update(updates).eq('id', deity.id);
    if (!error) alert("Temple Details Updated Successfully!");
  };

  return (
    <form action={handleUpdate} className="grid grid-cols-1 gap-6 p-8 bg-spiritual rounded-3xl border-2 border-accent/20">
      <div>
        <label className="block text-sm font-bold text-orange-900 mb-2">Deity Name</label>
        <input name="name" defaultValue={deity.name} className="w-full p-3 rounded-lg border border-orange-200" />
      </div>
      <div>
        <label className="block text-sm font-bold text-orange-900 mb-2">Aarti Timing</label>
        <input name="time" defaultValue={deity.aarti_time} className="w-full p-3 rounded-lg border border-orange-200" />
      </div>
      <div>
        <label className="block text-sm font-bold text-orange-900 mb-2">Detailed Description</label>
        <textarea name="description" defaultValue={deity.description} rows={5} className="w-full p-3 rounded-lg border border-orange-200" />
      </div>
      <button type="submit" className="bg-accent text-white py-3 rounded-lg font-bold shadow-md hover:bg-orange-700">
        Update Mandir Data
      </button>
    </form>
  );
}