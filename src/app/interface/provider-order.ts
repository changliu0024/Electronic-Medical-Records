export class ProviderOrder {
  constructor(
    public date: any,
    public orders: string,
    public signature: string,
    public verified: boolean,
    public deleted: boolean
  ) { }
}