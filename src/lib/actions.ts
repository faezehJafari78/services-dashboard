"use server";

import { revalidatePath } from 'next/cache';
import { updateServerStatus as apiUpdateServerStatus, updateResourceAllocation as apiUpdateResourceAllocation } from './mock-api';
import type { ServerStatus } from './types';

export async function updateServerStatus(id: string, status: ServerStatus) {
  try {
    await apiUpdateServerStatus(id, status);
    revalidatePath('/servers');
    revalidatePath('/');
    return { success: true, message: `وضعیت سرور با موفقیت به ${status} تغییر کرد.` };
  } catch (error) {
    return { success: false, message: 'تغییر وضعیت سرور با خطا مواجه شد.' };
  }
}

export async function updateResourceAllocation(id: string, change: number) {
  try {
    await apiUpdateResourceAllocation(id, change);
    revalidatePath('/resources');
    revalidatePath('/');
    return { success: true, message: 'تخصیص منابع با موفقیت به روز شد.' };
  } catch (error) {
    return { success: false, message: 'به روز رسانی منابع با خطا مواجه شد.' };
  }
}
