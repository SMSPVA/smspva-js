import { SMSPVA, isPending } from 'smspva-sdk';
const client = new SMSPVA({ apiKey: 'example' });
const stock = await client.rental.getCountriesByService({service:'opt20',dtype:'week',voicecount:1});
const calls: number | Record<string,number> | undefined = stock.data?.UK?.voiceCount;
const capability: boolean | null | undefined = (await client.rental.getOrders()).data?.[0]?.voice;
void calls; void capability;
await client.rental.create({dtype:'week',dcount:1,country:'UK',service:'opt20',voice:-1});
// @ts-expect-error Rental uses different voice modes than Activation V2.
await client.rental.create({dtype:'week',dcount:1,country:'UK',service:'opt20',voice:2});
// @ts-expect-error The stock query only accepts 0 or 1.
await client.rental.getCountWithProviders({country:'UK',voicecount:-1});
await client.rental.getDefaultServices();
await client.rental.getDefaultServices({exclusive:1});
// @ts-expect-error The catalog only accepts 0 or 1.
await client.rental.getDefaultServices({exclusive:2});
// @ts-expect-error Direct service lookups do not accept exclusive.
await client.rental.getCountriesByService({service:'opt5001',exclusive:1});
const compact = await client.activation.getAllNumberCountsCompact();
const byCountry = await client.activation.getCountryNumberCountsCompact({ country: 'ua' });
const count: number | undefined = compact.data[0]?.Services.opt20;
const rating: unknown = byCountry.data[0]?.Rating;
void count; void rating;
// @ts-expect-error The country variant requires a country.
await client.activation.getCountryNumberCountsCompact({});
const balance = await client.activation.getBalance();
void balance;
await client.rental.getCountries();
const quote = await client.rental.getProlongPrice({ id: 123, days: 7 });
const quotedPrice: number | undefined = quote.data?.price;
void quotedPrice;
await client.rental.getDataWithProviders({ country: 'UK', operator_prices: 1 });
await client.rental.getCountriesByService({ service: 'opt20', dtype: 'week', operator_prices: 1 });
const multi = await client.rental.createMulti({ country: 'UK', services: 'opt20,opt77', dtype: 'week', dcount: 1 });
for (const item of multi.data ?? []) {
  if (typeof item !== 'string') { const expiry: string | number | undefined = item.until; void expiry; }
}
// @ts-expect-error Extension quotes require an actual day count.
await client.rental.getProlongPrice({ id: 123 });
await client.email.getProviders();
const sms = await client.activation.receiveSms({ orderid: 123 });
if (!isPending(sms)) void sms.data;
const completed = await client.activation.waitForSms({ orderid: 123, expiresAt: Date.now() + 60_000 });
void completed.data;
// @ts-expect-error Required path parameter is missing.
await client.activation.getNumber({});
// @ts-expect-error API order IDs are numeric in this operation.
await client.activation.receiveSms({ orderid: '123' });
// @ts-expect-error Unknown query parameter must be rejected.
await client.email.getProviders({ madeUp: true });
