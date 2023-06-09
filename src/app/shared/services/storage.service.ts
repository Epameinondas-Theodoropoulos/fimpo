import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  async set(key: string, value: any): Promise<void> {
    await localStorage.setItem(
      key,
      JSON.stringify(value)
    );
  }

  async get(key: string): Promise<any> {
    const item = await localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  }

  async remove(key: string): Promise<void> {
    await localStorage.removeItem(key);
  }

}
