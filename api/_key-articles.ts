/**
 * Full versions of six short articles, shown in place of the text stored in Firestore.
 * They answer the questions owners of salons, clinics, restaurants and shops search for.
 * An article edited in the admin panel after REWRITTEN shows the admin version instead.
 * Every figure links to its source; add no figure without one.
 */
export const REWRITTEN = '2026-12-27T00:00:00.000Z';

export const KEY_ARTICLES: Record<string, { title: string; excerpt: string; content: string }> = {
  'salon-empty-chair': {
    title: 'How to Reduce No-Shows in a Salon: 7 Steps That Work',
    excerpt: 'Salon clients miss appointments because they forget, cannot cancel easily or lose nothing by staying away. Seven steps to fix each cause, with a booking demo you can try.',
    content: `## Short answer

To reduce no-shows in a salon, send a reminder the day before and again about two hours before, make it easy to move an appointment, take a small deposit for long services, and keep a waitlist to fill the gaps. Reminders come first, because most missed appointments are simply forgotten.

## What does a no-show cost your salon?

An empty chair earns nothing, and that hour cannot be sold again. Work out your own figure with this sum:

> Missed appointments in a week × your average price × 52 = what no-shows cost you in a year

For example, a salon that misses 4 appointments a week at an average of $40 loses 4 × 40 × 52 = $8,320 in a year. Use your own numbers, because the answer decides how much effort the problem deserves.

## 1. Send two reminders, not one

Send the first reminder 24 hours before, so there is still time to offer the slot to someone else. Send the second about 2 hours before, for people who are busy that day.

The best evidence comes from healthcare, where missed appointments have been studied for years. A [Cochrane review of eight trials](https://pubmed.ncbi.nlm.nih.gov/24310741/) found that 67.8% of patients attended with no reminder and 78.6% attended after a text message. Salons are different from clinics, but people forget in the same way.

A good reminder is short:

> Hi Sara, your Signature Facial is tomorrow at 3:30 PM with Mahnoor. Reply 1 to confirm or 2 to change the time.

## 2. Make changing the time easier than not turning up

Some clients stay away because calling to cancel feels awkward. Give them a link or a one-word reply that moves the booking. A cancelled slot you know about can be sold. A silent one cannot.

## 3. Take a deposit for long or expensive services

Bridal work, colour and braiding can block a chair for hours. A small deposit, taken off the final bill, makes the booking serious. Leave short services without a deposit, so that new clients are not put off.

## 4. Write a cancellation policy people can understand

Two sentences are enough: how much notice you need, and what happens to the deposit without it. Show it before the client confirms, not after they miss the appointment.

## 5. Keep a waitlist

When somebody cancels, the slot should be offered straight away to a client who wanted that time. Without a list, the owner has to remember who asked, and usually cannot.

## 6. Stop double bookings at the source

A paper register or a chat thread lets two people hold the same time. One of them walks out, and that costs you the client as well as the hour. A booking system locks the slot the moment it is taken.

## 7. Watch who misses appointments

A few clients often cause most of the gaps. When you can see a client's history, you can ask only those people for a deposit and leave your regulars alone.

## See how it works

This demo shows both sides: the client choosing a service, a stylist and a time, and the owner seeing the day's appointments and each client's history.

:::demo salonbook:::

For a finished example, open the [Greater Heights Hair website](/demos/greater-heights/). Clients pick a style and a free time, and the salon confirms it from its own dashboard.

## Paper, a booking app or your own system?

1. **A paper register or WhatsApp chat** costs nothing and is fine for one chair and a few bookings a day.
2. **A ready-made booking app** is quick to start and usually has a monthly fee. You work within its design and its rules.
3. **Your own system** sits on your own website, follows your services, staff and deposit rules, and keeps the client list with you. It takes longer to build and makes sense once bookings are a daily job.

## Common questions

### How many reminders should a salon send?

Two is a good start: one the day before and one about two hours before. More than that begins to annoy regular clients.

### Should I charge a no-show fee?

A deposit is easier. It is agreed before the visit, so you never have to chase anyone for money afterwards.

### Can reminders go out on WhatsApp automatically?

Yes. Automatic reminders use the WhatsApp Business Platform with a message template approved by Meta, and Meta charges for each message delivered.

### How long does a salon booking system take to build?

A full web app usually takes us 4 to 8 weeks. You get a written fixed price and a timeline before any work starts. More details are on our [booking systems page](/services/automation).

*Run a salon or parlour? Message me "CHAIR" on WhatsApp and I will show you how this would look with your own services.*`,
  },

  'clinic-patient-token-queues': {
    title: 'How to Reduce Patient Waiting Time in a Clinic: Digital Tokens Explained',
    excerpt: 'Patients get angry when they do not know how long they will wait. How a digital token system works, how to start one in a small clinic, and what to measure.',
    content: `## Short answer

To reduce waiting time in a clinic, give each patient a digital token, show the live queue on their phone, and send a WhatsApp message when their turn is near. Patients can then wait outside or at home, the reception stays calm, and the clinic can see its real waiting time and fix it.

## Why do patients wait so long?

The usual reasons have little to do with the doctor being slow:

- Everybody arrives at opening time, because a paper token rewards whoever comes first.
- Nobody knows the length of the queue until they are standing in it.
- A patient steps out for tea, misses their turn, and the order has to be argued again.
- Appointments and walk-ins share one line with no clear rule.
- Nobody measures the wait, so nobody can say whether it is getting better.

## How does a digital token system work?

1. **Check in.** The patient gets a token at reception, or from a link or QR code on their own phone.
2. **Watch the queue.** Their phone shows the number being served, how many people are ahead and an estimated wait.
3. **Get called.** A WhatsApp message arrives when they are next, with the room number.
4. **See the doctor.** The doctor presses one button to call the next patient, or skips someone who is not there.
5. **Look at the day.** The clinic sees patients seen, the average wait and how many are still waiting.

Try both screens here. Take a token as a patient, then switch to the doctor and call the next one:

:::demo clinictoken:::

## Tokens or appointments: which one is right?

- **Tokens** suit walk-in clinics and general OPD, where people arrive without booking.
- **Appointments** suit dentists, specialists and anything with a fixed length.
- **Both together** suit most growing clinics. Keep fixed times for booked patients and fill the spaces between them with tokens. Tell patients the rule, so that nobody feels skipped.

## How to start in a small clinic

1. **Measure for one week.** Write down when each patient arrives and when they go in. This is the number you will improve.
2. **Pick one doctor or one room.** Run tokens there first and keep paper as a backup.
3. **Keep a person at reception.** Some patients have no smartphone. Staff can issue a token for them and call the number aloud.
4. **Decide the exceptions.** Emergencies, elderly patients and small children may need to go first. Agree this before the first busy morning.
5. **Compare after two weeks.** Look at the average wait and at how many patients left without being seen.

## Do reminders help with booked patients?

Yes. A [Cochrane review of eight trials](https://pubmed.ncbi.nlm.nih.gov/24310741/) found that text message reminders raised attendance at healthcare appointments from 67.8% to 78.6%. They worked about as well as phone calls, and in two of the studies they cost less for each patient who attended.

## What about patient privacy?

Show token numbers on the public screen, not names or conditions. Collect only what the queue needs, which is a name and a phone number. Keep medical details out of WhatsApp messages: "Token A-11, please come to Room 2" is enough.

## Common questions

### Do patients need to install an app?

No. A token can open in the phone's browser from a link, and the alert arrives on WhatsApp.

### What happens when the internet goes down?

Agree a fallback before you start. The simplest one is to keep calling numbers from the last list on the reception screen until the connection returns.

### Can it handle more than one doctor?

Yes. Each doctor or room has its own queue, and the reception sees all of them.

### How much does a clinic token system cost?

It depends on the number of doctors, the screens and the messages you need. We give a written fixed price after a free 30-minute call. You can read more on our [booking and reminder systems page](/services/automation).

*Run a clinic? Message me "TOKEN" on WhatsApp and I will show you what this looks like in your waiting room.*`,
  },

  'whatsapp-ai-restaurant-ordering': {
    title: 'How to Take Restaurant Orders on WhatsApp Automatically',
    excerpt: 'How a WhatsApp ordering bot takes a restaurant order from menu to kitchen, what it needs before it can start, what it costs to run and when you do not need one.',
    content: `## Short answer

To take restaurant orders on WhatsApp automatically, connect your number to the WhatsApp Business Platform and add an ordering assistant that shows the menu, asks for size and extras, takes the address, repeats the total and sends the confirmed order to the kitchen. A person takes over when a customer asks for something unusual.

## What goes wrong with phone orders?

At rush hour one phone line meets a busy counter. Calls are missed, items are written down wrong, and customers on hold order from somewhere else. A wrong order costs you twice, because you cook it again and often refund it too.

Chat fixes two of these problems at once. Many customers can order at the same time, and every order is in writing.

## How does a WhatsApp ordering bot work?

1. **The customer writes** "menu" or simply says what they want.
2. **The assistant shows** your dishes with prices.
3. **It asks the right questions:** size, spice level and extras.
4. **It takes the address,** or offers the one used last time.
5. **It repeats the order and total** and waits for the customer to confirm.
6. **The kitchen gets it,** complete and readable, on a screen or a printer.
7. **The customer gets updates** while the food is prepared and delivered.

Try it as a customer. Order something, change the spice level and check out:

:::demo foodbot:::

## What do you need before you start?

- **A clean menu.** Every item with its price, sizes and extras. Most delays come from a menu that only exists in someone's head.
- **Delivery areas and charges,** written as clear rules.
- **Opening hours,** including the time you stop taking orders.
- **A phone number for the business.** Check first how the number you use today can be connected.
- **One person who takes over** complaints, large orders and allergy questions.

## What does it cost to run?

There are three parts:

1. **Building and connecting it** to your menu and kitchen.
2. **WhatsApp messages.** Since 1 October 2026 [Meta charges for each message delivered](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/) on the Business Platform, including replies inside the 24-hour window. The rate depends on the country, so a bot that says everything in four messages costs less than one that needs twelve.
3. **The AI service** that reads what customers type.

Ask any supplier to show these three separately.

## When do you not need a bot?

If you get a handful of orders a day, the free WhatsApp Business app is enough. It has a product catalogue, quick replies and an away message. Start there and move to automatic ordering when messages wait unanswered at busy times.

## WhatsApp or a delivery app?

They do different jobs. A delivery app brings people who do not know you yet and takes a commission. WhatsApp serves the people who already have your number, and the customer list stays with you. Many restaurants use both and invite regulars to order directly.

## Mistakes to avoid

- **Letting the assistant guess about allergies.** It should pass the question to a person every time.
- **No way to reach a human.** Customers forgive a bot that hands over quickly.
- **Prices in two places.** The menu in the chat must be the same one the counter uses.
- **Skipping the final confirmation.** Repeating the order and total is what prevents wrong deliveries.

## Common questions

### Can it take orders in more than one language?

Yes. The assistants we build reply in English or Urdu, and other languages can be discussed for your area.

### Can customers pay in the chat?

They can pay cash on delivery, or open a payment link sent in the chat. What is possible depends on your country and payment provider.

### Does it work for table bookings too?

Yes. The same assistant can take a name, a time and the number of guests.

### Will it replace my staff?

No. It takes over repeated typing and phone calls, so staff can look after the food and the people in front of them.

Read more about [WhatsApp and website assistants](/services/ai-assistants).

*Run a restaurant or takeaway? Message me "ORDER" on WhatsApp and I will show you how this looks with your menu.*`,
  },

  'unconfirmed-cod-orders': {
    title: 'How to Reduce COD Returns in Pakistan: 8 Practical Steps',
    excerpt: 'Refused cash-on-delivery parcels cost you courier charges, time and stock. Eight steps to cut them, from confirming every order to rewarding prepaid customers.',
    content: `## Short answer

To reduce COD returns, confirm every order on WhatsApp before you ship it, check the address, hold suspicious orders, dispatch quickly and tell the customer when the parcel is coming. Then offer a small reward for paying in advance. Confirmation comes first, because it stops bad orders before you pay a courier.

## How common are COD returns?

[DHL's guide for Pakistani sellers](https://www.dhl.com/discover/en-pk/e-commerce-advice/e-commerce-best-practice/subscription-marketing/how-pakistani-e-commerce-sellers-can-reduce-cod-returns) puts the national return rate for cash-on-delivery parcels at 18 to 20%, or about 1 in 5. The same guide says that nearly 70% of online shoppers in Pakistan prefer COD, so refusing to offer it is rarely an option.

## What does one refused parcel cost?

> Courier charge out + courier charge back + packing + damage + the days your stock could not be sold

Add this up for your own shop. Compare it with the profit on one delivered order, and you will see how many good orders it takes to pay for one refusal.

## Why do customers refuse parcels?

- They ordered on impulse and changed their mind.
- They forgot, because the parcel took too long.
- The address or phone number was wrong.
- Nobody was at home with the cash.
- The product looked different from the photo.
- The order was never real.

Each step below removes one of these reasons.

## 1. Confirm every order before dispatch

Send a WhatsApp message within minutes, with the product, the amount and two choices: YES to confirm, NO to cancel. Remind people who do not answer, and do not ship until they do. We have written the full method, with the message to copy, in [how to confirm COD orders on WhatsApp](/blog/confirm-cod-orders-whatsapp-pakistan).

## 2. Check the address in the same message

Ask for the house number, the street, the area and a nearby landmark. A courier cannot deliver to "near the mosque, Peshawar".

## 3. Hold suspicious orders

Look for several orders from one number within minutes, a very large first order, or a number that has refused before. Call these customers, or ask for part of the payment in advance.

## 4. Dispatch the same day or the next

The longer a parcel takes, the easier it is to forget or regret. Fast dispatch is one of the cheapest ways to cut refusals.

## 5. Tell the customer when to expect it

Send one message when the parcel leaves and one on delivery day with the amount to keep ready. Many refusals happen because nobody at home had the cash.

## 6. Show the product as it is

Use real photos, give sizes in centimetres and inches, and mention the fabric or material. A customer who knows what is coming has less reason to send it back.

## 7. Reward customers who pay first

DHL suggests a 5 to 10% discount, cashback or free delivery for prepaid orders. Even a small move from COD to prepaid lowers your returns, because people rarely refuse what they have already paid for.

## 8. Track the numbers every week

Watch three figures: confirmed orders, delivered orders and refused orders. Break them down by city, product and courier. One product or one area often causes far more returns than the rest.

## Let the system do the repeating

Steps 1, 2 and 3 are the same work for every order, so a machine does them well. In this demo you can create an order, reply as the customer and watch the seller's dashboard change:

:::demo codconfirm:::

## Common questions

### What is RTO?

RTO means return to origin. It is a parcel that goes back to the seller because the customer refused it or could not be reached.

### Should I stop offering COD?

Usually not, because many customers would leave. Limit it instead: no COD for customers who refused before, and part payment for very expensive orders.

### Is a phone call better than WhatsApp?

A call works, but it needs a person for every order and many people do not pick up unknown numbers. Use WhatsApp for everyone and calls for those who do not reply.

### Can this work with my Shopify or Instagram orders?

Yes, as long as the name, number, address and product reach one place. See our [e-commerce tools](/services/ecommerce).

*Selling on Instagram, Facebook or your own store? Message me "COD" on WhatsApp and I will take you through the full system.*`,
  },

  'ai-assistant-whatsapp-website-any-business': {
    title: 'WhatsApp AI Assistant for Business: How It Works, Cost and Setup',
    excerpt: 'What a WhatsApp AI assistant can and cannot do for a small business, what you pay for, how to set one up in six steps and the mistakes that annoy customers.',
    content: `## Short answer

A WhatsApp AI assistant is software that answers customers on your business number from your own prices, timings and policies. It can take bookings and orders at any hour and passes the chat to a person when it should not answer alone. You need a business number, clear written information and someone to take the difficult chats.

## What can it do?

- Answer the questions you get every day: prices, opening hours, location and delivery areas.
- Take a booking or an order and repeat the details back.
- Send confirmations and reminders.
- Reply in the customer's language. Ours answer in English or Urdu.
- Work on WhatsApp and as a chat on your website, from the same information.

## What should it not do?

- Give medical, legal or financial advice.
- Agree to discounts or refunds you have not approved.
- Guess when it does not know. The right answer is "I will ask a colleague".
- Pretend to be a person.

Try one before you read further. Change the type of business, then switch between WhatsApp and the website:

:::demo bizbot:::

## The app or the Business Platform?

**The WhatsApp Business app** is free and runs on your phone. It has a catalogue, quick replies and an away message. It suits a small business where one person can answer most messages.

**The WhatsApp Business Platform,** often called the API, is what connects software to WhatsApp. An assistant that holds real conversations, checks your calendar and saves orders needs this one.

## What does a WhatsApp AI assistant cost?

There are three costs, and a clear quotation shows each of them:

1. **Setup.** Preparing your information, building the conversation and connecting your calendar, orders or website.
2. **WhatsApp messages.** Since 1 October 2026 [Meta charges for each message delivered](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/), including replies inside the 24-hour window. The rate depends on the country. Messages from customers to you are not charged.
3. **The AI service,** which is paid by how much text it reads and writes.

We price the setup per project. After a free 30-minute call you get a written fixed price, so you know it before any work starts.

## How to set one up in six steps

1. **Collect 30 real questions** from your chats. These show what customers ask, which is often different from what owners expect.
2. **Write the answers once:** prices, hours, areas, policies and exceptions.
3. **Choose one job to start with.** Bookings or orders, not everything together.
4. **Decide who takes over,** when, and how quickly.
5. **Test it with difficult messages:** spelling mistakes, voice notes, angry customers and two questions in one line.
6. **Read the chats every week** and correct the answers that were weak.

## Does WhatsApp allow AI assistants?

A business may use one to serve its own customers. What Meta has restricted is general-purpose assistants that do anything for anyone. We explain the difference in [our article on the December 2026 change](/blog/whatsapp-evicts-ai-agents-december-14).

You also need permission before you start a conversation, and an approved template when you write first or after 24 hours of silence.

## Mistakes that annoy customers

- Hiding the way to reach a person.
- Long messages that nobody reads on a phone.
- Asking for details the customer has already given.
- Old prices, because nobody updated the assistant.

## Common questions

### Which businesses gain the most?

Those with many similar questions and customers who write after hours: salons, clinics, restaurants, shops and repair services.

### Can I keep my current WhatsApp number?

Often yes, but it depends on how the number is used today. Check this before you print it anywhere new.

### How long does it take?

It depends on what it must connect to. Answering questions is quick to prepare. Booking into a live calendar takes longer. You get a timeline with the proposal.

### What happens to my customers' data?

Ask where chats are stored, who can read them and how to delete them. Collect only what the booking or order needs.

See [what is included in our assistants](/services/ai-assistants), or start with [restaurant ordering on WhatsApp](/blog/whatsapp-ai-restaurant-ordering).

*Want this on your WhatsApp and website? Message me "BOT" on WhatsApp and I will show you what it looks like for your business.*`,
  },

  'ai-voice-receptionist-missed-calls': {
    title: 'AI Receptionist for Small Business: How to Stop Losing Missed Calls',
    excerpt: 'Most callers do not leave a voicemail and few call back. What an AI receptionist does, when a simpler fix is enough, and how to test one before it answers real customers.',
    content: `## Short answer

An AI receptionist answers your business phone when nobody can. It greets the caller, answers common questions, books an appointment into your calendar and passes urgent calls to a person, with a written summary of every call. It suits businesses that miss calls while working or after closing. If you miss only a few, call forwarding or an automatic text may be enough.

## How many calls do small businesses miss?

More than most owners think. The phone company Quo studied [38.9 million calls to small businesses](https://www.quo.com/blog/business-call-answer-rate/) between August and October 2026:

- 47% of the calls that rang through to a person were not answered.
- Only 15% of callers left a voicemail.
- Only 18% of first-time callers tried again.

These are Quo's own customers, so your figure will be different. Your phone's call log will show it: count last month's missed calls and see how many you called back.

Phone calls are also worth answering. Invoca, which analyses business calls, reports that [45% of phone leads in home services](https://www.invoca.com/blog/lead-conversion-rate-benchmarks) become customers on the call.

## What are your options?

1. **Call forwarding.** Send missed calls to a second person. Free or cheap, and right when somebody can always pick up.
2. **An automatic text.** "Sorry we missed you. Reply here and we will help." Simple, and good for customers who like to write.
3. **An answering service.** Real people answer for you. Friendly, but they may not see your calendar, and you pay for their time.
4. **An AI receptionist.** Answers every call at once, books into your calendar and never closes. It needs setting up and regular checking.

Start with the simplest option that solves your problem.

## What happens on a call?

1. The assistant answers, says the name of your business and tells the caller it is an automatic assistant.
2. It asks what the caller needs.
3. It answers simple questions, such as hours, areas and standard prices.
4. It offers free times and books one.
5. It passes urgent calls to a person straight away.
6. You get a summary, the caller's number and the full text of the call.

This demo follows a heating company after hours. Answer the ringing call, then open the bookings and transcripts:

:::demo voicefront:::

## Which calls should reach a person?

Write this list before anything else, because it matters more than the voice:

- Danger: gas, fire, flooding, medical emergencies.
- Complaints and angry customers.
- Large or unusual jobs.
- Anyone who asks for a human.

The assistant should never try to solve an emergency. It should give the right number and alert you.

## How to test it before it answers customers

1. Call it yourself twenty times with real questions.
2. Ask someone with a different accent, and someone in a noisy street, to do the same.
3. Interrupt it, change your mind and ask two things at once.
4. Check that each booking appears correctly in the calendar.
5. Start with after-hours calls only, and read every summary for two weeks.

## What should you ask a supplier?

- What do I pay each month, and what does each minute cost?
- Where are recordings kept, and for how long?
- Do callers have to be told that they are recorded? The rules depend on your country.
- What happens when the service is down?
- Can I keep my number and leave whenever I want?

## Common questions

### Will callers know it is AI?

They should. Say so in the first sentence. Most people care more about getting an answer and a time than about who gives it.

### Can it book into my existing calendar?

Usually, if the calendar can be connected to other software. Check this first, because an assistant that only takes messages solves half the problem.

### Is it better than a WhatsApp assistant?

It depends on how your customers reach you. If they call, start with the phone. If they write, start with a [WhatsApp AI assistant](/blog/ai-assistant-whatsapp-website-any-business).

*Miss calls after hours? Message me "CALLS" on WhatsApp and I will show you what this looks like for your business.*`,
  },
};
