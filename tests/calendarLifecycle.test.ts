import assert from 'node:assert/strict';
import { generateKeyPairSync } from 'node:crypto';
import { actionToken, brandedEmail, ensureEventActions, eventLinks, eventClient, getActionEvent, reminderDue, sendEventEmail, type ServiceEvent } from '../src/lib/calendarLifecycle';
const { privateKey } = generateKeyPairSync('rsa', {modulusLength:2048});
process.env.GCAL_SERVICE_ACCOUNT_EMAIL='test@example.com';
process.env.GCAL_SERVICE_ACCOUNT_KEY=privateKey.export({type:'pkcs8',format:'pem'}).toString();
process.env.GCAL_CALENDAR_ID='test';
process.env.RESEND_API_KEY='test';
const { sendBookingEmailsRaw } = await import('../src/lib/emailService');
const now = Date.now();
const event:ServiceEvent={id:'abcde',summary:'Canapé <script>',description:'👤 Client : Zoé\n✉️ Email : zoe@example.com\n📞 Téléphone : 0600000000\n📍 Lieu : Toulouse\n🛠 PRESTATIONS :\nNettoyage canapé\n💶 TOTAL : 99 €',start:{dateTime:new Date(now+23*3600000).toISOString()},end:{dateTime:new Date(now+24*3600000).toISOString()}};
assert.equal(eventClient(event).name,'Zoé');
assert.equal(eventClient({...event,description:'<p>Nom : Zoé</p><p>E-mail : zoe@example.com</p>'}).email,'zoe@example.com');
assert.equal(reminderDue(event,now),true);
assert.equal(reminderDue({...event,start:{dateTime:new Date(now+25*3600000).toISOString()}},now),false);
assert.equal(reminderDue({...event,start:{dateTime:new Date(now-3600000).toISOString()}},now),false);
assert.equal(reminderDue({...event,extendedProperties:{private:{cfReminderStart:event.start!.dateTime!}}},now),false);
assert.equal(reminderDue({...event,extendedProperties:{private:{cfReminderStart:'old slot'}}},now),true);
let mails:any[]=[]; let fail=false;
globalThis.fetch = async (url:any,init?:RequestInit) => {
  if (String(url).includes('oauth2.googleapis.com')) return Response.json({access_token:'test'});
  if (String(url).includes('api.resend.com')) {
    const body=JSON.parse(String(init?.body));
    mails.push(body);
    return fail ? Response.json({message:'failure'},{status:500}) : Response.json({id:'sent'});
  }
  if (String(url).includes('googleapis.com/calendar')) {
    if (init?.method==='PATCH') Object.assign(event,JSON.parse(String(init.body)));
    return Response.json(event);
  }
  throw new Error('Unexpected request');
};
await ensureEventActions(event);
assert.match(event.description!,/Envoyer une demande/);
assert.doesNotMatch(event.description!,/Confirmer un acompte/);
const description=event.description;
await ensureEventActions(event);
assert.equal(event.description,description);
const token=await actionToken(event.id!);
assert.equal((await getActionEvent(token)).id,event.id);
await assert.rejects(getActionEvent(token+'x'),/INVALID_LINK/);
await assert.rejects(getActionEvent(token,'deposit'),/INVALID_LINK/);
assert.equal((await getActionEvent(await actionToken(event.id!,'deposit'),'deposit')).id,event.id);
await sendEventEmail(event,'confirmation');
assert.equal(mails.length,1);
assert.match(mails[0].html,/cid:cleanfresh-logo/);
assert.equal(mails[0].attachments[0].content_id,'cleanfresh-logo');
assert.doesNotMatch(mails[0].html,/<script>/);
assert.doesNotMatch(mails[0].html,/prestation-review/);
await sendEventEmail(event,'confirmation');
assert.equal(mails.length,1);
fail=true;
await assert.rejects(sendEventEmail(event,'reminder'),/EMAIL_SEND_FAILED/);
assert.equal(event.extendedProperties?.private?.cfReminderStart,undefined);
fail=false;
await sendEventEmail(event,'reminder');
assert.equal(event.extendedProperties?.private?.cfReminderStart,event.start!.dateTime);
await assert.rejects(sendEventEmail(event,'deposit','100.00'),/INVALID_DEPOSIT_AMOUNT/);
await sendEventEmail(event,'deposit','49.50');
assert.match(mails.at(-1).html,/Reste à régler/);
assert.match(mails.at(-1).html,/49,50/);
assert.match(mails.at(-1).html,/Nettoyage canapé/);
const depositCount=mails.length;
await sendEventEmail(event,'deposit','49.50');
assert.equal(mails.length,depositCount);
await assert.rejects(sendEventEmail(event,'deposit','25.00'),/DEPOSIT_ALREADY_RECORDED/);
await sendEventEmail(event,'review',undefined,'first-request');
assert.match(mails.at(-1).html,/g.page/);
const firstReviewCount=mails.length;
await sendEventEmail(event,'review',undefined,'first-request');
assert.equal(mails.length,firstReviewCount);
await sendEventEmail(event,'review',undefined,'second-request');
assert.equal(mails.length,firstReviewCount+1);
event.start!.dateTime=new Date(now-7200000).toISOString();event.end!.dateTime=new Date(now-3600000).toISOString();
await sendEventEmail(event,'review');
const count=mails.length;
await sendEventEmail(event,'review');
assert.equal(mails.length,count);
assert.match(mails.at(-1).html,/g.page/);
assert.match(brandedEmail('Test','OK'),/logo-email.png/);
console.log('Calendar lifecycle checks passed: client extraction, J-1 timing, rescheduling, signed actions, private deposit link, logo CID, escaping, failures and duplicate suppression.');

const links = await eventLinks(event);
const reviewLink = new URL(links.review);
assert.equal(reviewLink.searchParams.get('token'), token);
assert.equal(reviewLink.searchParams.get('n'), 'Zoé');
assert.equal(reviewLink.searchParams.get('f'), event.summary);
const booking = {items:[{service_id:'canape',service_name:'Canapé',formule_name:'2 places',formule_price:99,options:[]}],total_price:99,booking_date:'2026-10-14',booking_time:'15:00',client_name:'Zoé',client_phone:'0600000000',client_email:'zoe@example.com',client_street:'Rue test',client_zip:'31000',client_city:'Toulouse',cancel_url:'https://cleanetfresh.fr/annuler?token=test',review_url:links.review};
await sendBookingEmailsRaw(booking);
assert.doesNotMatch(mails.at(-2).html,/envoyer-avis/);
assert.ok(mails.at(-1).html.includes(links.review.replace(/&/g,'&amp;')));
console.log('Owner email and calendar share the signed review link; no private review action in client email.');

const { default: runReminders } = await import('../api/reminders');
process.env.GMAIL_USER = '';
process.env.GMAIL_APP_PASSWORD = '';
process.env.VITE_OWNER_EMAIL = 'owner@example.test';
process.env.CRON_SECRET = 'test-secret';
const start = new Date(now + 7 * 86400000).toISOString();
const pending = {
  ...event, id: 'new-booking', created: new Date(now).toISOString(), start: { dateTime: start },
  extendedProperties: { private: { cfConfirmationPending: 'true', cfOwnerNotificationPending: 'true', cfAnalyticsSource: 'website', cfTotalPrice: '99' } },
};
const historic: ServiceEvent = {
  ...pending, id: 'older-booking',
  extendedProperties: { private: { cfConfirmationStart: start, cfConfirmationPending: 'false' } },
};
const stored = [structuredClone(pending), historic];
const deliveries: string[] = [];
const ownerKeys: string[] = [];
let ownerUnavailable = true;
globalThis.fetch = async (url, init) => {
  const endpoint = String(url);
  if (endpoint.includes('oauth2.googleapis.com')) return Response.json({ access_token: 'mock' });
  if (endpoint.includes('api.resend.com')) {
    const recipient = JSON.parse(String(init?.body)).to[0];
    if (recipient === 'owner@example.test') {
      const key = new Headers(init?.headers).get('Idempotency-Key');
      if (key) ownerKeys.push(key);
      if (ownerUnavailable) return Response.json({ message: 'Unavailable' }, { status: 503 });
    }
    deliveries.push(recipient);
    return Response.json({ id: 'accepted' });
  }
  if (endpoint.includes('googleapis.com/calendar')) {
    if (init?.method !== 'PATCH') return Response.json({ items: stored });
    const target = stored.find(item => endpoint.endsWith('/' + item.id));
    assert.ok(target);
    Object.assign(target, JSON.parse(String(init.body)));
    return Response.json(target);
  }
  throw new Error('Unexpected request in simulated delivery');
};
async function retry() {
  let code = 0;
  await runReminders({ method: 'GET', headers: { authorization: 'Bearer test-secret' } }, {
    status(value: number) { code = value; return this; },
    json() {},
  });
  return code;
}

await assert.rejects(sendBookingEmailsRaw(booking, pending));
assert.deepEqual(deliveries, ['zoe@example.com']);
assert.equal(stored[0]!.extendedProperties!.private!.cfConfirmationStart, start);
assert.equal(await retry(), 207);
assert.deepEqual(deliveries, ['zoe@example.com']);
ownerUnavailable = false;
assert.equal(await retry(), 200);
assert.equal(await retry(), 200);
assert.deepEqual(deliveries, ['zoe@example.com', 'owner@example.test']);
assert.deepEqual(ownerKeys, ['cf-new-booking-owner', 'cf-new-booking-owner']);
assert.deepEqual(stored[0]!.extendedProperties!.private, {
  cfConfirmationStart: start, cfConfirmationPending: 'false', cfOwnerNotificationPending: 'false',
  cfOwnerSent: 'true', cfAnalyticsSource: 'website', cfTotalPrice: '99',
});
assert.equal(historic.extendedProperties!.private!.cfOwnerSent, undefined);

// An owner outage must never postpone a due client reminder.
stored[0]!.start = { dateTime: new Date(now + 12 * 3600000).toISOString() };
const saved = stored[0]!.extendedProperties!.private!;
delete saved.cfOwnerSent;
saved.cfOwnerNotificationPending = 'true';
ownerUnavailable = true;
assert.equal(await retry(), 207);
assert.deepEqual(deliveries.slice(2), ['zoe@example.com']);
assert.equal(stored[0]!.extendedProperties!.private!.cfReminderStart, stored[0]!.start!.dateTime);
