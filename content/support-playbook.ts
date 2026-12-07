import type {
  DecisionTable,
  EscalationRules,
  FeatureItem,
  RefundSop,
  ReplyChecklist,
  SectionIntro,
  SupportPolicyItem,
  SupportShowcaseLabels,
  SupportTicket,
} from "@/types/content";

// How we handle common Shopify support tickets: our playbook and ticket scenarios.
// The homepage shows the intro, principles, tickets and store policy; the SOP,
// decision table, escalation rules and checklist are kept for a dedicated page.

const AGENT = "VAC Customer Support Executive";
const STORE = "[Store Name]";
const agentSignOff = ["Best regards,", AGENT, STORE];
const noteSignOff = [`— ${AGENT}`];

export const supportPlaybookIntro: SectionIntro = {
  eyebrow: "Our support playbook",
  title: "How we handle support tickets",
  intro:
    "Every decision follows your store policy. Anything above an agent's limit goes to your manager with a clear note.",
};

export const supportPrinciples: FeatureItem[] = [
  {
    title: "Policy-first decisions",
    description:
      "We check your store policy before every refund, return, cancellation or replacement.",
    icon: "BookOpen",
  },
  {
    title: "Clear escalation",
    description:
      "Anything above the agent limit goes to your manager with a structured note: what happened, the policy check and what we need.",
    icon: "CornerUpRight",
  },
  {
    title: "Honest expectations",
    description:
      "We never promise delivery dates or outcomes outside our control. Customers hear what is realistic.",
    icon: "HeartHandshake",
  },
  {
    title: "Accurate details",
    description:
      "Order numbers, amounts and dates are always taken from Shopify admin, and every reply says what happens next.",
    icon: "ClipboardCheck",
  },
];

export const supportShowcaseLabels: SupportShowcaseLabels = {
  ticketsTitle: "Five common tickets, start to finish",
  ticketsIntro:
    "The customer's message, what we did in Shopify admin and the reply we sent.",
  tabListLabel: "Support tickets",
  ticketPrefix: "Ticket",
  orderPrefix: "Order",
  actions: "Action in Shopify",
  followUp: "See escalation",
  policyTitle: "Store policy used in these examples",
};

/** Ticket open by default on the homepage. */
export const defaultSupportTicketId = "damaged-item";

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

export const refundSop: RefundSop = {
  title: "Refund request SOP",
  intro: "When a customer asks for a refund:",
  steps: [
    { text: "Find the order in Shopify admin (search by order # or email)." },
    {
      text: "Check the fulfillment status:",
      branches: [
        "Unfulfilled, wants the whole order cancelled → cancel the order",
        "Unfulfilled, wants only part removed → partial refund + restock (don't cancel)",
        "Fulfilled → go to step 3",
      ],
    },
    {
      text: "Check that the order is within the return window (30 days).",
      branches: [
        "Outside the window → politely decline and explain the policy",
      ],
    },
    { text: "Ask the reason. If the item is damaged, request a photo." },
    {
      text: "Damaged item → refund without return (no restock). Change of mind → create a return first.",
    },
    {
      text: "If the amount is above the agent limit, or the action needs a permission we don't have → leave an internal note on the order and escalate to the manager.",
    },
    { text: "Reply to the customer with next steps, then close the ticket." },
  ],
};

export const decisionTable: DecisionTable = {
  title: "When to cancel, refund or return",
  intro:
    "The first question is always: has the order been fulfilled (shipped)?",
  columns: {
    situation: "Customer situation",
    shipped: "Shipped?",
    action: "Action",
    restock: "Restock?",
  },
  rows: [
    {
      situation: "Ordered by mistake, wants the whole order cancelled",
      shipped: "No",
      action: "Cancel",
      restock: "Yes",
    },
    {
      situation: "Item out of stock, can't be shipped",
      shipped: "No",
      action: "Cancel (reason: items unavailable)",
      restock: "Yes",
    },
    {
      situation: "Suspicious / fraudulent order",
      shipped: "No",
      action: "Cancel (reason: fraudulent)",
      restock: "Yes",
    },
    {
      situation: "Wants to remove only part of the order",
      shipped: "No",
      action: "Partial refund",
      restock: "Yes",
    },
    {
      situation: "Item arrived damaged (photo provided, no return needed)",
      shipped: "Yes",
      action: "Refund",
      restock: "No",
    },
    {
      situation: "Delivered late, asks for compensation",
      shipped: "Yes",
      action: "Partial refund (amount only)",
      restock: "No",
    },
    {
      situation: "Discount didn't apply, overcharged",
      shipped: "Either",
      action: "Partial refund (difference)",
      restock: "No",
    },
    {
      situation: "Wrong size / colour, wants to send it back",
      shipped: "Yes",
      action: "Return → inspect → restock → refund",
      restock: "Yes",
    },
    {
      situation: "Wants a different size instead",
      shipped: "Yes",
      action: "Return + exchange",
      restock: "Yes",
    },
    {
      situation: "Received one item, asking about the other",
      shipped: "Partly",
      action: "Check timeline → fulfill remaining item",
      restock: "—",
    },
    {
      situation: "Parcel hasn't arrived",
      shipped: "Yes",
      action: "Check tracking first, then decide",
      restock: "—",
    },
    {
      situation: "Card was declined at checkout",
      shipped: "No order",
      action: "Nothing in admin; suggest another card or contacting the bank",
      restock: "—",
    },
  ],
};

export const escalationRules: EscalationRules = {
  title: "When to escalate",
  intro: "Before acting, we ask four questions:",
  questions: [
    "Is the amount above the agent limit?",
    "Is the situation not clearly covered by the store policy?",
    "Do we lack the permission for this action?",
    "Is it a risky situation (very upset customer, chargeback or legal threat, suspected fraud)?",
  ],
  rule: 'If any answer is "yes" → escalate. If all are "no" → handle it directly.',
  noteIntro: "Every escalation note follows the same structure:",
  noteStructure: [
    "Header: order # · customer · topic",
    "What happened, with evidence",
    "Policy check",
    "What we're requesting, and why",
  ],
};

export const replyChecklist: ReplyChecklist = {
  title: "Reply checklist",
  intro: "Before sending any reply:",
  items: [
    "Customer addressed by first name",
    "Order number included",
    "Amounts and dates copied from Shopify admin",
    "Says what was done and what happens next",
    'No condescending phrases ("please have patience", "as you know")',
    "Signed with name / role and store name",
  ],
};

/* ------------------------------------------------------------------ */
/* Store policy                                                        */
/* ------------------------------------------------------------------ */

export const storePolicy: SupportPolicyItem[] = [
  {
    label: "Shipping",
    text: "Orders ship within 2 business days. Split shipments are allowed at no extra cost.",
  },
  {
    label: "Cancellation",
    text: "Only before the order is fulfilled.",
  },
  {
    label: "Returns",
    text: "Within 30 days, unused items only. The customer pays return shipping (unless the item is damaged or wrong).",
  },
  {
    label: "Damaged or wrong item",
    text: "The customer sends a photo within 7 days → refund or replacement, no return needed.",
  },
  {
    label: "Replacements",
    text: "Ship within 2 business days via standard shipping. Expedited shipping is not available.",
  },
  {
    label: "Refunds",
    text: "Take 5–10 business days to appear, depending on the bank.",
  },
  {
    label: "Agent limit",
    text: "Agents can refund or replace up to $100. Anything above that → escalate to the manager.",
  },
];

/* ------------------------------------------------------------------ */
/* Tickets                                                             */
/* ------------------------------------------------------------------ */

export const supportTickets: SupportTicket[] = [
  {
    id: "duplicate-order",
    number: 1,
    tabLabel: "Duplicate order",
    title: "Duplicate order",
    tag: "Partial refund",
    order: "#1007",
    customerMessage: {
      kind: "customer",
      label: "Customer",
      body: [
        "Hi, I accidentally ordered 2 snowboards instead of 1. I only need one. Can you fix this? Thanks, Lisa",
      ],
    },
    actions: [
      "Checked order #1007: Paid + Unfulfilled",
      "Customer wants to keep one item → partial refund, not cancellation",
      "Refund amount of $600 is above the $100 agent limit → escalated to manager, approved",
      "Refunded 1 item ($600), restock ON (item never left the warehouse), customer notification ON",
    ],
    reply: {
      kind: "agent",
      label: "Reply",
      body: [
        "Hi Lisa,",
        "Thanks for letting us know! I've removed the extra snowboard from your order #1007 and refunded $600.00 to your original payment method. It may take 5–10 business days to appear, depending on your bank.",
        "Your remaining Hydrogen snowboard is scheduled to ship by December 8, with expected delivery between December 11–15. You'll get a tracking link by email as soon as it ships.",
        "If there's anything else I can help with, just reply to this email.",
      ],
      signature: agentSignOff,
    },
  },
  {
    id: "split-shipment",
    number: 2,
    tabLabel: "Split shipment",
    title: "Split shipment request",
    tag: "Partial fulfillment",
    order: "#1006",
    customerMessage: {
      kind: "customer",
      label: "Customer",
      body: [
        "Hi, can you ship whatever is ready now? I need the first item urgently for a trip this weekend. The second one can come later. — David",
      ],
    },
    actions: [
      "Checked order #1006: Paid + Unfulfilled, 2 different items",
      "Checked store policy: split shipments allowed at no extra cost",
      "Mark as fulfilled → selected only the first item (Liquid) and unchecked the second",
      "Added tracking number and carrier (UPS), customer notification ON",
      "Result: order status → Partially fulfilled",
      "Did not promise weekend delivery, since carrier timing is outside our control",
    ],
    reply: {
      kind: "agent",
      label: "Reply",
      body: [
        "Hi David,",
        "Thanks for letting us know! I've arranged for your first item to ship separately. It's being prepared now, and you'll receive a tracking link by email as soon as it's on its way.",
        "I do want to be upfront: once it ships, delivery time depends on the carrier, so I can't guarantee it will arrive before this weekend. The tracking link will show you the latest estimated delivery date.",
        "Your second item will follow in a separate shipment at no extra cost.",
      ],
      signature: agentSignOff,
    },
  },
  {
    id: "damaged-item",
    number: 3,
    tabLabel: "Damaged item",
    title: "Damaged item",
    tag: "Escalation required",
    order: "#1006",
    customerMessage: {
      kind: "customer",
      label: "Customer",
      body: [
        "Hi, I got the first snowboard yesterday, but there's a big crack on the bottom 😞 I've attached a photo. I really needed this for my trip. What can you do? — David",
      ],
    },
    actions: [
      "Checked order #1006: Paid + Partially fulfilled. The damaged item (Liquid) was the fulfilled one",
      "Checked policy: photo received within 7 days → eligible for refund or replacement, no return needed",
      "Item value of $749.95 is above the $100 agent limit → escalated to manager with an internal note on the order timeline",
      "Offered the customer both options without committing until approved",
      "After approval and the customer's choice: refunded 1 × Liquid ($749.95), restock OFF (damaged, not returned), customer notification ON",
      "Left the second item (still unfulfilled) untouched",
    ],
    reply: {
      kind: "agent",
      label: "First reply (options)",
      body: [
        "Hi David,",
        "I'm really sorry your snowboard arrived damaged, especially with your trip coming up. Thanks for sending the photo so quickly, it helps a lot.",
        {
          heading: "Here are your options:",
          ordered: true,
          items: [
            {
              lead: "Replacement:",
              text: "we ship a new board within 2 business days. To be honest, with standard shipping it likely won't arrive before this weekend.",
            },
            {
              lead: "Full refund",
              text: "of $749.95 to your original payment method (takes 5–10 business days to appear, depending on your bank).",
            },
          ],
        },
        "Either way, there's no need to send the damaged board back. Just let me know which option you'd prefer, and I'll get it moving right away.",
      ],
      signature: agentSignOff,
    },
    followUp: [
      {
        kind: "internal",
        label: "Internal escalation note",
        heading: "Escalation: #1006 · David Kim · Damaged item",
        body: [
          {
            items: [
              "Item: The Collection Snowboard: Liquid ($749.95). Arrived with a crack, photo attached",
              "Photo received within 7 days → eligible per policy (no return needed, no restock)",
              "Above the $100 agent limit, so approval is needed",
              "Offered customer: replacement OR full refund. Waiting for his choice",
              "Requesting approval for either option. The customer has a trip this weekend, so a quick response would help.",
            ],
          },
        ],
        signature: noteSignOff,
      },
      {
        kind: "manager",
        label: "Manager's reply",
        body: ["Approved for either option. Thanks for the clear note."],
      },
      {
        kind: "customer",
        label: "Customer's reply",
        body: [
          "Thanks for being honest about the timing. Since a replacement won't make it before my trip anyway, I'll take the full refund.",
        ],
      },
      {
        kind: "agent",
        label: "Final reply",
        body: [
          "Hi David,",
          "Thanks for your patience. I've issued a full refund of $749.95 for the damaged Liquid snowboard to your original payment method. It may take 5–10 business days to appear, depending on your bank. There's no need to send the damaged board back.",
          "Your second item, the Compare at Price Snowboard, is still on its way as planned, and you'll get a tracking link once it ships.",
          "Sorry again for the trouble, and I hope you still have a great trip!",
        ],
        signature: agentSignOff,
      },
    ],
  },
  {
    id: "cancellation",
    number: 4,
    tabLabel: "Cancellation",
    title: "Cancellation with escalation",
    tag: "Escalation required",
    order: "#1008",
    customerMessage: {
      kind: "customer",
      label: "Customer",
      body: [
        "Hi, I placed an order about an hour ago but I changed my mind. Please cancel the whole order and refund me. Thanks, Mark",
      ],
    },
    actions: [
      "Checked order #1008: Paid + Unfulfilled",
      "Cancellation allowed per policy (before fulfillment) → cancelled immediately so it couldn't ship, restocked",
      'Refund of $785.95 is above the $100 agent limit → refund set to "Later", staff note added, escalated to manager',
      "After approval: refunded $785.95 (no second restock), customer notification ON",
    ],
    reply: {
      kind: "agent",
      label: "First reply",
      body: [
        "Hi Mark,",
        "Thanks for letting us know! I've cancelled your order #1008, so it won't be shipped. Your refund of $785.95 is being processed, and you'll get a confirmation email as soon as it's issued.",
      ],
      signature: agentSignOff,
    },
    followUp: [
      {
        kind: "internal",
        label: "Internal escalation note",
        heading: "Escalation: #1008 · Mark Lee · Cancellation refund",
        body: [
          {
            items: [
              "Customer changed his mind ~1 hour after ordering; order was unfulfilled",
              'Order cancelled + restocked (within policy). Refund set to "Later"',
              "Requesting approval to refund $785.95 to the original payment method (above the $100 agent limit)",
            ],
          },
        ],
        signature: noteSignOff,
      },
      {
        kind: "manager",
        label: "Manager's reply",
        body: [
          "Approved. Good call cancelling first so it couldn't ship. Go ahead with the full refund.",
        ],
      },
      {
        kind: "customer",
        label: "Customer's reply",
        body: [
          "Thanks for the quick response! Just to confirm, when will I see the money back on my card?",
        ],
      },
      {
        kind: "agent",
        label: "Final reply",
        body: [
          "Hi Mark,",
          "Good news: your full refund of $785.95 for order #1008 has been issued to your original payment method.",
          "To answer your question: it usually takes 5–10 business days to appear on your card, depending on your bank. If you don't see it after that, just reply here and I'll look into it.",
        ],
        signature: agentSignOff,
      },
    ],
  },
  {
    id: "return",
    number: 5,
    tabLabel: "Return",
    title: "Return (change of mind)",
    tag: "Return and refund",
    order: "#1007",
    customerMessage: {
      kind: "customer",
      label: "Customer",
      body: [
        "Hi, my snowboard arrived yesterday, but it's too long for me. It's completely unused and still in the original wrapping. Can I return it for a refund? Thanks, Lisa",
      ],
    },
    actions: [
      "Checked order #1007: Paid + Fulfilled, within the 30-day window, unused → eligible",
      "Created return (qty 1), no shipping required (customer pays return shipping per policy)",
      "Logged the customer's return tracking number on the order timeline",
      "Item received + inspected → escalated the $600 refund (above the $100 limit), approved",
      "Process and refund: restock ON, refunded $600, customer notification ON",
      "Declined the return shipping refund ($28) per policy, with a clear reason",
    ],
    reply: {
      kind: "agent",
      label: "First reply (return instructions)",
      body: [
        "Hi Lisa,",
        "Thanks for letting us know, and sorry the board didn't fit! Your order #1007 is within our 30-day return window, so you're all set to return it.",
        {
          heading: "How to return:",
          ordered: true,
          items: [
            "Pack the board unused, in its original wrapping",
            "Ship it to: [return address]",
            "Reply with the tracking number once it's on its way",
          ],
        },
        "As this is a change-of-mind return, return shipping is paid by the customer, per our policy.",
        "Once we receive and check the board, we'll issue a refund of $600.00 to your original payment method. It may then take 5–10 business days to appear, depending on your bank.",
        "If you'd prefer a shorter size instead of a refund, just let me know and I'll check what's available.",
      ],
      signature: agentSignOff,
    },
    followUp: [
      {
        kind: "customer",
        label: "Customer's reply",
        context: "After the return was created, before the board arrived",
        body: [
          "Hi, thanks for the clear instructions! I've shipped the board back today. Tracking number: 1Z999AA10123456784 (UPS).",
          "Quick question: will the return shipping cost ($28) also be refunded? Thanks, Lisa",
        ],
      },
      {
        kind: "internal",
        label: "Internal escalation note",
        context: "After the item arrived",
        heading: "Escalation: #1007 · Lisa Brown · Return refund",
        body: [
          {
            items: [
              "Return received and inspected: unused, original wrapping",
              "Within the 30-day window, change of mind (customer paid return shipping)",
              "Requesting approval to refund $600.00 (above the $100 agent limit)",
            ],
          },
        ],
        signature: noteSignOff,
      },
      {
        kind: "manager",
        label: "Manager's reply",
        body: [
          "Approved. Thanks for confirming it was inspected before asking.",
        ],
      },
      {
        kind: "agent",
        label: "Final reply",
        body: [
          "Hi Lisa,",
          "Good news: your board arrived and everything checked out. I've issued a refund of $600.00 for order #1007 to your original payment method. It may take 5–10 business days to appear, depending on your bank.",
          "About the return shipping: I understand it's not ideal, but since this was a change-of-mind return, the $28 shipping cost isn't refundable under our return policy.",
          "If there's anything else I can help with, just reply to this email.",
        ],
        signature: agentSignOff,
      },
    ],
  },
];
