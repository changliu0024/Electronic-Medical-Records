export class ProviderOrder {
  constructor(
    public id: number,
    public date: any,
    public orders: string[],
    public signature: string,
    public verified: boolean,
    public actions: any[]
  ) { }
}