// AUTO-GENERATED customer-protection policy content, region-aware.
// Filled with {placeholders} at render time from region business/contact config.
// US = FTC/CCPA/Magnuson-Moss · EU = GDPR/BGB/DDG (+German Impressum & Widerruf) · AU = ACL/Privacy Act.

export interface RawSection { heading: string; body: string[]; }
export interface RawPolicy { title: string; updated: string; intro: string; sections: RawSection[]; }

export const LEGAL_CONTENT: Record<string, Record<string, RawPolicy>> = {
  "US": {
    "returns": {
      "title": "Returns & Refunds Policy",
      "updated": "July 2026",
      "intro": "This policy explains how to return an item purchased from {brand}, when you are eligible for a refund, and how refunds are calculated and issued. It applies to purchases made in {region} and shipped within the United States. There is no federal cooling-off period for online purchases, but the return terms stated here are a binding part of your order and we honor them in full.",
      "sections": [
        {
          "heading": "Return Window",
          "body": [
            "You may request a return within {returnDays} calendar days of the delivery date for most items in new, unused, resalable condition with all original packaging, hardware, manuals, and accessories included.",
            "To start a return, contact us at {email} or {phone} with your order number and the reason for the return. We will issue a Return Merchandise Authorization (RMA) number and return instructions. Items returned without an RMA number may be delayed or refused.",
            "Return shipping arrangements depend on the item. For freight and oversized goods, we will coordinate carrier pickup; do not arrange your own freight without written confirmation from us."
          ]
        },
        {
          "heading": "How to Return an Item — Step by Step",
          "body": [
            "1. Contact us at {email} or {phone} within {returnDays} days of delivery with your order number and the reason for the return.",
            "2. We issue you a Return Merchandise Authorization (RMA) number and written return instructions, including the return address and — for freight or oversized items — a scheduled carrier pickup.",
            "3. Repack the item securely in its original packaging with all hardware, manuals, and accessories included. Do not arrange your own freight without written confirmation from us.",
            "4. Send the item back, or hand it to the carrier we schedule, with the RMA number clearly marked on the outside. Items returned without an RMA number may be delayed or refused.",
            "5. Once we receive and inspect the item, we issue your refund to the original payment method within {refundDays} business days."
          ]
        },
        {
          "heading": "Who Pays Return Shipping",
          "body": [
            "Change-of-mind returns: you are responsible for the cost of return shipping. For small items you may ship the return yourself; for freight or oversized items (containers, trailers, saunas, large machinery) we arrange carrier pickup and deduct the actual return freight cost, plus any applicable restocking fee, from your refund. We disclose these costs to you in writing before you commit to the return.",
            "Our error: if an item arrives damaged, defective, or incorrect, we pay all return shipping, no restocking fee applies, and you receive a full refund including any original shipping you paid."
          ]
        },
        {
          "heading": "Items That Cannot Be Returned",
          "body": [
            "Custom-built, made-to-order, or customer-specified items (for example containers modified to order, custom-fabricated trailers, or configured equipment) are final sale and cannot be returned or refunded once production has begun.",
            "Items that have been used, installed, assembled, fueled, or altered from their original condition, and any product missing its original packaging or serial-numbered components, may be ineligible for return or subject to a reduced refund.",
            "Clearance and final-sale items are sold as marked and are not returnable unless they arrive damaged or defective."
          ]
        },
        {
          "heading": "Restocking Fee",
          "body": [
            "Returns of heavy, oversized, or freight-shipped goods that are not damaged or defective are subject to a restocking fee of 15% of the item price. This fee covers inspection, repackaging, and return freight handling and is disclosed here before purchase.",
            "The restocking fee does not apply when a return is caused by our error, a shipping error, or a product that arrives damaged or defective."
          ]
        },
        {
          "heading": "Refund Method and Timing",
          "body": [
            "Approved refunds are issued to the original payment method used for the order. We cannot refund to a different card or account.",
            "Once we receive and inspect your returned item, refunds are processed within {refundDays} business days. Depending on your bank or card issuer, it may take additional time for the credit to appear on your statement.",
            "Refunds are calculated as the item price paid, less any applicable restocking fee and less original shipping charges, except where the return results from our error or a damaged or defective product, in which case shipping is also refunded."
          ]
        },
        {
          "heading": "Damaged, Defective, or Incorrect Items",
          "body": [
            "Inspect every delivery on arrival. For freight and oversized shipments, note any visible damage on the carrier's delivery receipt and report it to us within 48 to 72 hours of delivery so we can file a freight claim in time. Photograph the packaging and the product before and during unpacking.",
            "If an item arrives damaged, defective, or is not what you ordered, contact us at {email} or {phone} and we will arrange a replacement, repair, or full refund at no additional cost to you, including return shipping."
          ]
        },
        {
          "heading": "How to Reach Us",
          "body": [
            "Questions about a return or refund can be directed to {legalName} at {email}, {phone}, or {addressInline}."
          ]
        }
      ]
    },
    "shipping": {
      "title": "Shipping Policy",
      "updated": "July 2026",
      "intro": "This policy explains how {brand} processes, ships, and delivers orders within the United States, including timelines, freight delivery, inspection requirements, and what happens if a shipment is delayed. It reflects the FTC Mail, Internet, and Telephone Order Merchandise Rule.",
      "sections": [
        {
          "heading": "Processing and Shipping Times",
          "body": [
            "We ship orders within the timeframe stated on the product page. When no specific time is stated, we ship within 30 days of receiving a completed order and cleared payment, as required by the FTC Mail, Internet, and Telephone Order Rule.",
            "Made-to-order, custom, and freight items may require additional lead time; the expected lead time is shown at checkout or confirmed by our team after the order is placed."
          ]
        },
        {
          "heading": "Handling and Transit Times",
          "body": [
            "Handling time (order processing before dispatch) is typically 1–3 business days for in-stock items. Made-to-order and custom items require additional lead time, which we confirm before production begins.",
            "Estimated transit time after dispatch: small parcel items typically arrive within 3–7 business days; freight and oversized items such as containers, trailers, saunas, and generators typically deliver within 3–15 business days, depending on your location and carrier scheduling. Freight carriers contact you to arrange a delivery appointment.",
            "Delivery is by parcel carrier for smaller items and by LTL/flatbed freight carrier for oversized items. These times are good-faith estimates, not guarantees; exact timing depends on the item, destination, and carrier. We email tracking or scheduling details once your order ships."
          ]
        },
        {
          "heading": "Shipping Delays",
          "body": [
            "If we cannot ship within the stated time or within 30 days, we will notify you of the delay, give you a revised shipping date, and offer you the choice to consent to the delay or to cancel for a full refund.",
            "If we do not receive your response to a delay notice, we will follow the FTC rule: for a delay of 30 days or less we may treat continued silence as consent, and for a longer delay we will cancel and refund the order unless you affirmatively agree to wait."
          ]
        },
        {
          "heading": "Freight and Oversized Deliveries",
          "body": [
            "Large items such as containers, trailers, saunas, and generators ship by freight carrier. Freight deliveries are typically curbside; the driver is not responsible for placing the item on your property or inside a structure unless you have arranged and paid for additional services.",
            "You are responsible for ensuring the delivery location is accessible to a freight truck and that adequate equipment or personnel are available to receive and unload the item if required. Failed or refused deliveries may incur redelivery or return freight charges.",
            "The carrier will typically contact you to schedule a delivery appointment. Please provide accurate contact information and respond promptly to avoid storage or redelivery fees."
          ]
        },
        {
          "heading": "Inspection on Delivery",
          "body": [
            "Inspect all freight shipments before signing the delivery receipt. If you see any damage to the packaging or product, note it in writing on the carrier's receipt and take photographs.",
            "Report any damage or shortage to us within 48 to 72 hours of delivery at {email} or {phone} so we can file a timely freight claim. Reporting damage after this window may limit our ability to file a claim on your behalf."
          ]
        },
        {
          "heading": "Shipping Costs and Destinations",
          "body": [
            "Shipping charges are calculated based on item weight, dimensions, and destination and are shown in full at checkout before you complete your order. We do not add undisclosed handling fees after purchase.",
            "Any applicable sales tax is calculated and shown, together with the full delivered price, before you confirm and before any payment is due. The price you approve is the price you pay — there are no hidden fees added after checkout.",
            "We currently ship within the United States. Delivery to certain remote areas, islands, or limited-access locations may require additional charges, which we will disclose before shipping."
          ]
        },
        {
          "heading": "Questions",
          "body": [
            "For shipping questions or status updates, contact {legalName} at {email}, {phone}, or {addressInline}."
          ]
        }
      ]
    },
    "terms": {
      "title": "Terms & Conditions",
      "updated": "July 2026",
      "intro": "These Terms and Conditions govern your use of the {brand} website and your purchase of products from {legalName}. By placing an order or using our site, you agree to these terms. Please read them together with our Returns, Shipping, Privacy, Payment, Warranty, Cancellation, and Cookies policies, which are incorporated by reference.",
      "sections": [
        {
          "heading": "About Us",
          "body": [
            "This website and the products sold on it are operated by {legalName}, located at {addressInline}. You can reach us at {email} or {phone}. Our {taxIdLabel} is {taxId}."
          ]
        },
        {
          "heading": "Orders and Acceptance",
          "body": [
            "Placing an order is an offer to purchase. Your order is accepted only when we send an order confirmation or ship the item. We reserve the right to decline or cancel any order, including for suspected fraud, pricing or description errors, or product unavailability, and to refund any amount charged in such cases.",
            "We make reasonable efforts to describe products, pricing, and availability accurately, but we do not warrant that all content is error-free. If an item is listed at an incorrect price or with a material error, we may cancel the affected order and refund you in full."
          ]
        },
        {
          "heading": "Pricing, Taxes, and Payment",
          "body": [
            "Prices are shown in US dollars and exclude applicable sales tax, which is calculated and displayed at checkout based on your shipping address. Payment terms for invoiced or business orders, where offered, are net {paymentTermsDays} days unless otherwise agreed in writing.",
            "Full payment terms, accepted methods, and security practices are described in our Payment Policy."
          ]
        },
        {
          "heading": "Product Use and Safety",
          "body": [
            "Equipment such as generators, mowers, grills, trailers, and farm gear must be installed, operated, and maintained in accordance with the manufacturer's instructions and all applicable laws, codes, and safety standards. You are responsible for verifying that a product is suitable and lawful for your intended use and location.",
            "We are not responsible for injury, damage, or loss resulting from improper installation, use, modification, or maintenance of products purchased from us."
          ]
        },
        {
          "heading": "Limitation of Liability",
          "body": [
            "To the fullest extent permitted by law, our total liability arising from any order is limited to the amount you paid for the product at issue. We are not liable for indirect, incidental, or consequential damages. Nothing in these terms limits any rights you have under applicable state or federal consumer-protection law, including implied warranties that cannot be waived.",
            "These limitations do not affect the warranty coverage described in our Warranty Policy or your statutory rights."
          ]
        },
        {
          "heading": "Governing Law and Changes",
          "body": [
            "These terms are governed by the laws of the state in which {legalName} operates, without regard to conflict-of-law rules, and by applicable US federal law.",
            "We may update these terms from time to time. The version in effect at the time of your order applies to that order. The current version is always posted on our site with its last-updated date."
          ]
        }
      ]
    },
    "privacy": {
      "title": "Privacy Policy",
      "updated": "July 2026",
      "intro": "This Privacy Policy explains how {legalName} collects, uses, shares, and protects personal information when you visit our site, contact us, or purchase products. It also describes the privacy rights available to residents of California and other US states with comparable laws, and how to exercise them.",
      "sections": [
        {
          "heading": "Information We Collect",
          "body": [
            "We collect information you provide directly, such as your name, shipping and billing address, email, phone number, and order details. When you pay, your card details are handled by our payment processor; we do not receive or store full card numbers.",
            "We also collect information automatically as you use our site, including IP address, device and browser type, pages viewed, and cookie identifiers. See our Cookies Policy for details."
          ]
        },
        {
          "heading": "How We Use Information",
          "body": [
            "We use personal information to process and deliver orders, provide customer support, prevent fraud, comply with legal obligations, improve our site and products, and, where permitted, send marketing communications you can opt out of at any time.",
            "We retain personal information only as long as needed for these purposes or as required by law, such as for tax and accounting records."
          ]
        },
        {
          "heading": "How We Share Information",
          "body": [
            "We share personal information with service providers who act on our behalf, such as payment processors, shipping and freight carriers, and IT and analytics vendors, under contracts that limit their use of the data.",
            "We do not sell your personal information for money. We may share certain online identifiers with advertising or analytics partners in ways that some laws define as 'selling' or 'sharing'; you can opt out as described below. We may also disclose information when required by law or to protect our rights."
          ]
        },
        {
          "heading": "Your California and State Privacy Rights",
          "body": [
            "Under the California Consumer Privacy Act as amended by the CPRA, and comparable state laws, eligible residents have the right to know what personal information we collect and how we use it, to access a copy of it, to correct inaccurate information, to delete it, to opt out of the sale or sharing of personal information, to limit the use of sensitive personal information, and to not be discriminated against for exercising these rights.",
            "The CCPA and similar laws apply to businesses that meet certain revenue or data-volume thresholds. Where these laws apply, we honor the rights described here."
          ]
        },
        {
          "heading": "Do Not Sell or Share My Personal Information",
          "body": [
            "We do not sell your personal information for money. You can opt out of any sharing of your personal information, and limit the use of sensitive personal information, by contacting us at {email}, and we will process your request.",
            "If you send us an opt-out request by email, we will honor it for your account and the personal information we hold about you."
          ]
        },
        {
          "heading": "How to Exercise Your Rights",
          "body": [
            "To make a privacy request, contact {legalName} at {email}, {phone}, or {addressInline}. We will verify your identity before fulfilling requests to access, correct, or delete information, and you may use an authorized agent where the law allows.",
            "We will respond within the timeframes required by applicable law and will not discriminate against you for exercising your rights. If we deny a request, we will explain why."
          ]
        },
        {
          "heading": "Security and Changes",
          "body": [
            "We use administrative, technical, and physical safeguards, including encryption in transit, to protect personal information. See our Payment Policy for payment-specific security details. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
            "We may update this policy from time to time and will post the revised version with a new last-updated date. For privacy questions, contact us at {email}."
          ]
        }
      ]
    },
    "payment": {
      "title": "Payment Policy",
      "updated": "July 2026",
      "intro": "This policy explains the payment methods {brand} accepts, when you are charged, and how we protect your payment information. Our goal is to make checkout clear and secure, with no hidden charges.",
      "sections": [
        {
          "heading": "Accepted Payment Methods",
          "body": [
            "Freight and oversized items — which make up the majority of our catalog — are paid by bank transfer against an itemized invoice: you receive the full delivered total and approve it before any payment is due. The exact transfer options for your region (and any methods available for smaller, non-freight items) are shown at checkout. We do not store card details on our own systems.",
            "For invoiced orders where credit terms are offered, payment is due net {paymentTermsDays} days from the invoice date unless a different term is agreed in writing."
          ]
        },
        {
          "heading": "When You Are Charged",
          "body": [
            "Prices are shown in US dollars. Applicable sales tax is calculated based on your shipping address and displayed at checkout before you confirm your order. The total you approve at checkout is the full amount you pay; we do not add undisclosed fees afterward.",
            "You place your order without paying at checkout. We then email your itemized invoice with the full delivered total; payment is by bank transfer and is due within net {paymentTermsDays} days of the invoice date. We confirm and schedule your order once payment clears. For made-to-order or custom items, we will tell you whether a deposit is required before production begins."
          ]
        },
        {
          "heading": "Payment Security",
          "body": [
            "All payment and personal data submitted through our site is transmitted over an encrypted TLS/SSL connection. Card transactions are processed by PCI-DSS compliant payment providers.",
            "Your card details are entered and handled directly by our payment processor. {legalName} does not receive or store full card numbers on its own systems. This reduces the risk to your payment information."
          ]
        },
        {
          "heading": "Authorization and Fraud Prevention",
          "body": [
            "Your card issuer may place a temporary authorization hold when you order. If a payment is declined or flagged, we may contact you to verify details before processing.",
            "We reserve the right to cancel orders that fail verification or that we reasonably suspect are fraudulent, and to refund any amount already charged."
          ]
        },
        {
          "heading": "Refunds",
          "body": [
            "Approved refunds are returned to the original payment method. Refund eligibility, timing, and any restocking fees are described in our Returns & Refunds Policy. For payment questions, contact {legalName} at {email} or {phone}."
          ]
        }
      ]
    },
    "warranty": {
      "title": "Warranty Policy",
      "updated": "July 2026",
      "intro": "This policy explains the warranty coverage that applies to products sold by {brand} and how to make a warranty claim. It reflects the federal Magnuson-Moss Warranty Act and your default rights under the Uniform Commercial Code. Warranty terms vary by product and manufacturer; the specific terms for your item are provided with the product.",
      "sections": [
        {
          "heading": "Manufacturer Warranties",
          "body": [
            "Many products we sell, including generators, mowers, grills, trailers, and other equipment, carry a written warranty from the manufacturer. Where a written warranty is provided, it is labeled as either 'Limited' or 'Full' in accordance with the Magnuson-Moss Warranty Act, and its full terms, duration, and coverage accompany the product or are available on request.",
            "Manufacturer warranties are honored according to their stated terms. We will help you access warranty service and, where applicable, connect you with the manufacturer."
          ]
        },
        {
          "heading": "Implied Warranties",
          "body": [
            "Under the Uniform Commercial Code, an implied warranty of merchantability applies to products by default, meaning goods are fit for their ordinary purpose. Consistent with the Magnuson-Moss Warranty Act, where a written warranty is offered we do not disclaim implied warranties; on a Limited written warranty, implied warranties may be limited in duration to the length of the written warranty where state law permits.",
            "Some states do not allow limitations on how long an implied warranty lasts, so those limitations may not apply to you. This policy gives you specific legal rights, and you may also have other rights that vary by state."
          ]
        },
        {
          "heading": "What Is Not Covered",
          "body": [
            "Warranties generally do not cover damage from misuse, accident, neglect, improper installation or maintenance, unauthorized modification or repair, or normal wear and tear. Consumable and wear parts may be excluded or covered for a shorter period.",
            "Custom-built and made-to-order items are covered by the specific warranty terms provided with the item, if any. Damage that occurs in shipping is handled under our Returns & Refunds and Shipping policies rather than under warranty."
          ]
        },
        {
          "heading": "How to Make a Warranty Claim",
          "body": [
            "To start a warranty claim, contact {legalName} at {email} or {phone} with your order number, the product details and serial number, and a description of the problem, including photographs where possible.",
            "We will review your claim, explain the applicable warranty terms, and coordinate repair, replacement, or other remedy as provided by the warranty. Keep your proof of purchase, as it may be required for service."
          ]
        }
      ]
    },
    "cancellation": {
      "title": "Cancellation Policy",
      "updated": "July 2026",
      "intro": "This policy explains how to cancel an order with {brand} before it ships and what happens to custom or made-to-order items. Cancelling is simple for in-stock orders, but items already in production have different rules, which we explain clearly below.",
      "sections": [
        {
          "heading": "Cancelling Before Shipment",
          "body": [
            "You may cancel most in-stock orders at no charge as long as the item has not yet shipped. To cancel, contact us as soon as possible at {email} or {phone} with your order number.",
            "If your order has already shipped, it cannot be cancelled, but you may be able to return it under our Returns & Refunds Policy once it arrives."
          ]
        },
        {
          "heading": "Custom and Made-to-Order Items",
          "body": [
            "Custom-built, made-to-order, and customer-configured items can be cancelled without charge only before production begins. Once fabrication or configuration has started, these items are final sale and cannot be cancelled or refunded, because they are built specifically for you.",
            "If you are unsure whether production has begun, contact us right away and we will check the status of your order."
          ]
        },
        {
          "heading": "Refunds for Cancelled Orders",
          "body": [
            "When we accept a cancellation, we refund the amount charged to your original payment method. Refunds are processed within {refundDays} business days after the cancellation is confirmed; the time for the credit to post depends on your bank or card issuer.",
            "If we cancel an order on our side, for example due to unavailability, a pricing error, or a delayed shipment you did not consent to, we refund the full amount charged."
          ]
        },
        {
          "heading": "Delayed Shipments",
          "body": [
            "If we cannot ship your order within the stated time or within 30 days and you do not consent to the delay, you may cancel for a full refund, consistent with our Shipping Policy and the FTC Mail, Internet, and Telephone Order Rule.",
            "To cancel a delayed order or ask about status, contact {legalName} at {email}, {phone}, or {addressInline}."
          ]
        }
      ]
    },
    "cookies": {
      "title": "Cookies Policy",
      "updated": "July 2026",
      "intro": "This Cookies Policy explains how {brand} uses cookies and similar technologies on our website, what they do, and how you can control them. It works together with our Privacy Policy.",
      "sections": [
        {
          "heading": "What Cookies Are",
          "body": [
            "Cookies are small text files stored on your device when you visit a website. We also use similar technologies such as pixels and local storage. Together these help our site function, remember your preferences, and understand how the site is used."
          ]
        },
        {
          "heading": "Types of Cookies We Use",
          "body": [
            "Strictly necessary cookies enable core functions like navigation, security, and checkout, and cannot be turned off. Preference cookies remember choices such as your region or login state.",
            "Analytics cookies help us understand site traffic and improve performance. Advertising and marketing cookies may be used to measure campaigns and show relevant ads; some of these involve sharing online identifiers with partners in ways certain state laws treat as a 'sale' or 'sharing'."
          ]
        },
        {
          "heading": "Managing Cookies and Your Choices",
          "body": [
            "You can manage or block non-essential cookies through your browser settings, which let you block or delete cookies at any time. Blocking some cookies may affect how the site works.",
            "We do not sell your personal information. To opt out of any sharing of your information, email us at {email} and we will process your request."
          ]
        },
        {
          "heading": "Questions",
          "body": [
            "For questions about how we use cookies, contact {legalName} at {email}, {phone}, or {addressInline}."
          ]
        }
      ]
    }
  },
  "EU": {
    "returns": {
      "title": "Returns & Right of Withdrawal",
      "updated": "July 2026",
      "intro": "At {brand} we want you to be fully satisfied with your purchase. This policy explains your statutory right of withdrawal as a consumer in the EU, how to return goods, and how refunds are handled. It supplements, but does not limit, your mandatory statutory rights. For the formal statutory instruction and model withdrawal form in German, please see our Widerrufsbelehrung.",
      "sections": [
        {
          "heading": "Your 14-Day Right of Withdrawal (Widerrufsrecht)",
          "body": [
            "As a consumer you have the right to withdraw from a distance contract within 14 days without giving any reason, in accordance with §355 and §312g of the German Civil Code (BGB) implementing EU Directive 2011/83/EU.",
            "The withdrawal period is 14 days from the day on which you, or a third party named by you who is not the carrier, acquired physical possession of the goods. Where an order comprises multiple goods delivered separately, the period runs from possession of the last item; for goods delivered in several lots, from the last lot.",
            "To exercise the right of withdrawal you must inform {legalName}, {addressInline}, email {email}, phone {phone}, by a clear statement (e.g. a letter or email) of your decision to withdraw. You may use the model withdrawal form provided in our Widerrufsbelehrung, but this is not obligatory. To meet the deadline it is sufficient to send your communication before the withdrawal period expires."
          ]
        },
        {
          "heading": "Effects of Withdrawal and Refunds",
          "body": [
            "If you withdraw, we will reimburse all payments received from you, including the standard outbound delivery costs (except for any supplementary costs arising from your choice of a type of delivery other than the least expensive standard delivery we offer), without undue delay and no later than {refundDays} days (statutory maximum 14 days) from the day we are informed of your withdrawal.",
            "We will make the reimbursement using the same means of payment you used for the original transaction, unless expressly agreed otherwise; in no case will you incur any fees for the reimbursement.",
            "We may withhold reimbursement until we have received the goods back, or until you have supplied evidence of having sent the goods back, whichever is the earliest."
          ]
        },
        {
          "heading": "Returning the Goods",
          "body": [
            "You must send back or hand over the goods to us without undue delay and in any event no later than {returnDays} days (statutory maximum 14 days) from the day on which you communicate your withdrawal. The deadline is met if you send the goods before the period of 14 days has expired.",
            "You bear the direct cost of returning the goods where we have informed you of this in advance. For bulky or oversized goods that cannot normally be returned by post (for example containers, trailers or saunas), the return cost is estimated at a maximum of the applicable freight/haulage charge, which will be shown to you before you order; a specific estimate is provided on the relevant product page.",
            "You are only liable for any diminished value of the goods resulting from handling other than what is necessary to establish their nature, characteristics and functioning."
          ]
        },
        {
          "heading": "Exemptions from the Right of Withdrawal",
          "body": [
            "The right of withdrawal does not apply to the supply of goods that are made to your specifications or are clearly personalised (§312g(2) No. 1 BGB). This includes bespoke or custom-built containers, made-to-order saunas, and trailers or equipment manufactured to your individual specification.",
            "Where a product is configured or built to consumer specification, this is clearly indicated before you place your order. Statutory guarantee rights (see our Warranty policy) remain fully unaffected by this exemption."
          ]
        }
      ]
    },
    "shipping": {
      "title": "Shipping & Delivery",
      "updated": "July 2026",
      "intro": "This policy explains how {brand} ships equipment within {region} and the wider EU, delivery times, costs, and the transfer of risk. All prices and shipping costs are disclosed transparently before you complete your order.",
      "sections": [
        {
          "heading": "Delivery Times",
          "body": [
            "Unless a different delivery date is stated on the product page or agreed in the order confirmation, we deliver the goods without undue delay and no later than 30 days after conclusion of the contract, in accordance with §312d BGB in conjunction with Art. 246a EGBGB.",
            "For large or made-to-order equipment such as containers, trailers and saunas, individual delivery windows and haulage arrangements apply and are confirmed with you before dispatch. If we are unable to meet an agreed delivery date, we will inform you promptly and, where required, offer a reasonable extension after which you may withdraw from the contract."
          ]
        },
        {
          "heading": "Shipping Costs",
          "body": [
            "All shipping and delivery costs are shown before you place a binding order. Prices are stated as \"inkl. gesetzl. MwSt., zzgl. Versand\" (including statutory VAT, plus shipping) in accordance with the Price Indication Ordinance (PAngV).",
            "For oversized goods requiring freight or crane delivery, charges depend on destination and access conditions and are calculated and displayed before you confirm your purchase."
          ]
        },
        {
          "heading": "Transfer of Risk",
          "body": [
            "For consumers, the risk of accidental loss of or damage to the goods passes to you only when the goods are handed over to you or a person designated by you, in accordance with §446 and §475(2) BGB.",
            "Please inspect the goods on delivery. Visible transport damage should be noted with the carrier where possible and reported to us promptly; this does not affect your statutory guarantee rights."
          ]
        },
        {
          "heading": "Delivery Area",
          "body": [
            "We deliver throughout {region} and to selected EU destinations. Where delivery to a particular location is not possible or incurs additional cost, this is indicated during checkout before you order."
          ]
        }
      ]
    },
    "terms": {
      "title": "General Terms & Conditions",
      "updated": "July 2026",
      "intro": "These General Terms and Conditions govern all contracts concluded between {legalName} (\"{brand}\", \"we\") and the customer via our online shop. They are supplemented by our Returns, Shipping, Warranty, Payment and Privacy policies.",
      "sections": [
        {
          "heading": "Scope and Contracting Party",
          "body": [
            "Your contracting party is {legalName}, {addressInline}, email {email}, phone {phone}. These terms apply in the version valid at the time of the order.",
            "A consumer is any natural person who concludes a contract for purposes predominantly outside their trade, business or profession (§13 BGB). An entrepreneur acts in the exercise of their trade or profession (§14 BGB)."
          ]
        },
        {
          "heading": "Conclusion of Contract",
          "body": [
            "The presentation of products in the shop does not constitute a binding offer but an invitation to place an order. By clicking the order button, labelled \"zahlungspflichtig bestellen\" (order with obligation to pay) in accordance with the Button Solution under §312j BGB, you submit a binding offer.",
            "We may accept your offer by sending an order confirmation or by dispatching the goods. An automatic acknowledgement of receipt does not constitute acceptance. Before submitting the order you can review all essential characteristics, the total price including all taxes and shipping, and correct input errors."
          ]
        },
        {
          "heading": "Prices and Payment",
          "body": [
            "All prices include statutory VAT and are stated plus shipping (\"inkl. gesetzl. MwSt., zzgl. Versand\"). Accepted payment methods and terms are set out in our Payment policy. Invoices are payable within {paymentTermsDays} days unless otherwise agreed."
          ]
        },
        {
          "heading": "Retention of Title",
          "body": [
            "The goods remain our property until full payment has been received (§449 BGB). For entrepreneurs, extended and prolonged retention of title provisions apply."
          ]
        },
        {
          "heading": "Right of Withdrawal and Guarantee",
          "body": [
            "Consumers have a statutory right of withdrawal as set out in our Returns policy and the German-language Widerrufsbelehrung. Statutory guarantee rights (Gewährleistung) under §437 BGB apply as described in our Warranty policy and cannot be excluded for consumers.",
            "In accordance with §36 VSBG, we are neither obliged nor willing to participate in dispute resolution proceedings before a consumer arbitration board (Verbraucherschlichtungsstelle)."
          ]
        },
        {
          "heading": "Governing Law",
          "body": [
            "The law of the Federal Republic of Germany applies, excluding the UN Convention on Contracts for the International Sale of Goods. For consumers, this choice of law does not deprive you of the protection afforded by mandatory provisions of the law of your country of habitual residence."
          ]
        }
      ]
    },
    "privacy": {
      "title": "Privacy Policy",
      "updated": "July 2026",
      "intro": "{brand} takes the protection of your personal data seriously. This Privacy Policy explains what personal data we process, on what legal basis, for how long, and what rights you have under the EU General Data Protection Regulation (GDPR) and the German Federal Data Protection Act (BDSG).",
      "sections": [
        {
          "heading": "Controller and Contact",
          "body": [
            "The controller responsible for data processing is {legalName}, {addressInline}, email {email}, phone {phone}. You can contact us at any time regarding data protection using these details."
          ]
        },
        {
          "heading": "What Data We Process and Why",
          "body": [
            "When you place an order we process the data necessary to perform the contract, such as your name, delivery and billing address, email, phone number and payment details, on the basis of Art. 6(1)(b) GDPR (performance of a contract).",
            "We process data to comply with legal obligations, for example tax and commercial-law retention duties, on the basis of Art. 6(1)(c) GDPR. We may process data for our legitimate interests, such as fraud prevention, network security and improving our services, on the basis of Art. 6(1)(f) GDPR. Where you have given consent, for example for a newsletter or non-essential cookies, processing is based on Art. 6(1)(a) GDPR.",
            "In accordance with Arts. 13 and 14 GDPR we provide this information at the point of collection. Providing certain data is necessary to conclude a contract; without it we cannot process your order."
          ]
        },
        {
          "heading": "Your Rights as a Data Subject",
          "body": [
            "You have the right of access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20), and to object to processing (Art. 21). Where processing is based on consent, you may withdraw that consent at any time with effect for the future (Art. 7(3)).",
            "You also have the right to lodge a complaint with a supervisory authority (Art. 77 GDPR), in particular in the Member State of your habitual residence, place of work, or the place of the alleged infringement. To exercise your rights, contact us at {email}."
          ]
        },
        {
          "heading": "International Transfers",
          "body": [
            "Where we transfer personal data to recipients in countries outside the EU/EEA, we ensure an adequate level of protection through an EU adequacy decision, the EU Standard Contractual Clauses (SCC) under Art. 46 GDPR, the EU-US Data Privacy Framework (DPF) where applicable, or another appropriate safeguard. You may request a copy of the relevant safeguards from us."
          ]
        },
        {
          "heading": "Retention Periods",
          "body": [
            "We retain personal data only as long as necessary for the purposes described or as required by law. Accounting and business records, including invoices, are retained for the statutory periods of 6 to 10 years under §257 HGB and §147 AO. Once retention obligations lapse and no other legal basis applies, the data is erased or anonymised."
          ]
        },
        {
          "heading": "Cookies and Tracking",
          "body": [
            "We use cookies and similar technologies as described in our Cookie Policy. Non-essential cookies are set only with your prior consent in accordance with §25 TDDDG."
          ]
        }
      ]
    },
    "payment": {
      "title": "Payment",
      "updated": "July 2026",
      "intro": "This policy sets out the payment methods {brand} accepts, when payment is due, and how your payment data is protected. All prices include statutory VAT and are shown before you place a binding order.",
      "sections": [
        {
          "heading": "Payment Methods",
          "body": [
            "We offer a range of secure payment methods, which are displayed during checkout. The available options may depend on the order value, the type of goods, and your delivery country.",
            "For large or made-to-order equipment, we may require an advance payment or deposit; any such requirement is clearly stated before you place your order."
          ]
        },
        {
          "heading": "Payment Terms",
          "body": [
            "Unless otherwise agreed, invoices are due within {paymentTermsDays} days of the invoice date without deduction. Where payment in advance is agreed, we dispatch the goods after receipt of payment.",
            "If you are in default of payment, we are entitled to statutory default interest. For consumers this is 5 percentage points above the base rate; for entrepreneurs 9 percentage points above the base rate (§288 BGB)."
          ]
        },
        {
          "heading": "Prices and VAT",
          "body": [
            "All prices are quoted in the applicable currency including statutory VAT and stated plus shipping (\"inkl. gesetzl. MwSt., zzgl. Versand\") in accordance with the Price Indication Ordinance (PAngV). The total price including all costs is shown before you confirm your order."
          ]
        },
        {
          "heading": "Payment Security",
          "body": [
            "Payment transactions are processed via secure, encrypted connections. Where third-party payment service providers are used, your payment data is handled in accordance with their terms and our Privacy Policy. We do not store full card details on our own systems beyond what is necessary and legally permitted."
          ]
        }
      ]
    },
    "warranty": {
      "title": "Warranty & Statutory Guarantee",
      "updated": "July 2026",
      "intro": "As a consumer you benefit from a mandatory two-year statutory guarantee (Gewährleistung) on goods purchased from {brand}. This policy explains your statutory guarantee rights, how they differ from any voluntary commercial guarantee (Garantie), and how to make a claim.",
      "sections": [
        {
          "heading": "Two-Year Statutory Guarantee (Gewährleistung)",
          "body": [
            "Consumers have a statutory guarantee of two years from delivery for defects existing at the time risk passed, in accordance with §437 and §438 BGB implementing EU Directive 2019/771. These rights are non-waivable and cannot be excluded or limited to your disadvantage for new goods.",
            "During the first 12 months after delivery, a defect that becomes apparent is presumed to have existed at the time of delivery, unless this presumption is incompatible with the nature of the goods or the defect (reversal of burden of proof, §477 BGB). After this period, you may need to demonstrate that the defect existed at delivery."
          ]
        },
        {
          "heading": "Remedy Hierarchy",
          "body": [
            "In the event of a defect you are first entitled to supplementary performance (Nacherfüllung) under §439 BGB, namely repair or replacement, at your choice, unless the chosen remedy is impossible or disproportionate.",
            "Only if supplementary performance fails, is refused, or is unreasonable may you, in a second step, reduce the purchase price or withdraw from the contract (§437 No. 2 and 3 BGB). Claims for damages or reimbursement of wasted expenditure remain possible under the statutory conditions. A minor defect does not entitle you to withdraw."
          ]
        },
        {
          "heading": "Statutory Guarantee vs. Commercial Guarantee",
          "body": [
            "The statutory guarantee (Gewährleistung) is your mandatory legal right against us as the seller and always applies free of charge.",
            "A commercial guarantee (Garantie, §443 BGB) is a voluntary, additional promise that a manufacturer or seller may give beyond the statutory guarantee. Where a manufacturer or we provide such a guarantee, its specific terms, duration and scope are stated with the product or in the guarantee statement supplied with the goods. A commercial guarantee never restricts or replaces your statutory guarantee rights."
          ]
        },
        {
          "heading": "Making a Claim",
          "body": [
            "To assert a guarantee claim, contact us at {legalName}, {addressInline}, email {email}, phone {phone}, describing the defect. We will advise on the return or inspection of the goods. Necessary expenses for supplementary performance, such as transport, are borne by us."
          ]
        }
      ]
    },
    "cancellation": {
      "title": "Cancellation Policy",
      "updated": "July 2026",
      "intro": "This policy summarises how you can cancel or withdraw from an order with {brand}, both under your statutory right of withdrawal and, where applicable, by mutual agreement. For the formal statutory instruction in German, please refer to our Widerrufsbelehrung.",
      "sections": [
        {
          "heading": "Statutory Right of Withdrawal",
          "body": [
            "As a consumer you may withdraw from the contract within 14 days without giving reasons, in accordance with §355 and §312g BGB. The period begins when you take physical possession of the goods. Full details, including how to exercise the right and the consequences, are set out in our Returns policy and the German-language Widerrufsbelehrung.",
            "To withdraw, send a clear statement to {legalName}, {addressInline}, email {email}, phone {phone}. You may use the model withdrawal form but are not required to. From June 2026, you may also exercise withdrawal online via a withdrawal function (Widerrufsbutton, §356a BGB)."
          ]
        },
        {
          "heading": "Cancellation Before Dispatch",
          "body": [
            "If you wish to change or cancel an order before it has been dispatched, please contact us as soon as possible. Where the goods have not yet been produced or shipped, we will do our best to accommodate a cancellation by mutual agreement, but outside the statutory right of withdrawal there is no automatic entitlement to cancel."
          ]
        },
        {
          "heading": "Custom and Made-to-Order Goods",
          "body": [
            "Goods that are made to your specifications or clearly personalised, such as bespoke containers, saunas or trailers, are exempt from the statutory right of withdrawal under §312g(2) No. 1 BGB. Once production of such goods has begun, cancellation is generally not possible. This is clearly indicated before you place your order."
          ]
        }
      ]
    },
    "cookies": {
      "title": "Cookie Policy",
      "updated": "July 2026",
      "intro": "This Cookie Policy explains how {brand} uses cookies and similar technologies, and how you can control them. We only store or access non-essential information on your device with your prior consent, in accordance with §25 of the German Telecommunications Digital Services Data Protection Act (TDDDG).",
      "sections": [
        {
          "heading": "What Are Cookies",
          "body": [
            "Cookies are small text files stored on your device when you visit a website. Similar technologies include pixels, local storage and SDKs. They allow a website to recognise your device and remember information about your visit."
          ]
        },
        {
          "heading": "Consent and Your Choices",
          "body": [
            "Non-essential cookies, for example those used for analytics, marketing or personalisation, are only set after you have given your prior, informed consent via our cookie banner, in accordance with §25(1) TDDDG.",
            "Our consent banner offers an equally prominent \"Accept\" and \"Reject\" option, so that declining is as easy as accepting. You can change or withdraw your consent at any time with effect for the future via the cookie settings, without affecting the lawfulness of processing based on consent before its withdrawal."
          ]
        },
        {
          "heading": "Strictly Necessary Cookies",
          "body": [
            "Strictly necessary cookies are required for the website to function, for example to enable the shopping cart, secure log-in, or to store your cookie preferences. These are exempt from the consent requirement under §25(2) TDDDG because they are strictly necessary to provide the service you requested. They cannot be switched off in our systems."
          ]
        },
        {
          "heading": "Data Protection",
          "body": [
            "Where cookies process personal data, this is done in accordance with our Privacy Policy and the GDPR. You can find information about the legal bases, retention periods and your data-subject rights there."
          ]
        }
      ]
    },
    "impressum": {
      "title": "Impressum",
      "updated": "Juli 2026",
      "intro": "Angaben gemäß §5 Digitale-Dienste-Gesetz (DDG) und §18 Medienstaatsvertrag (MStV).",
      "sections": [
        {
          "heading": "Anbieter",
          "body": [
            "{legalName}",
            "{addressInline}"
          ]
        },
        {
          "heading": "Vertreten durch",
          "body": [
            "Vertretungsberechtigte Person(en): siehe Handelsregistereintrag bzw. gesetzliche Vertreter von {legalName}."
          ]
        },
        {
          "heading": "Kontakt",
          "body": [
            "E-Mail: {email}",
            "Telefon: {phone}"
          ]
        },
        {
          "heading": "Registereintrag",
          "body": [
            "Eingetragen im Handelsregister, sofern anwendbar. Registergericht und Registernummer (HRB): siehe Handelsregisterauszug von {legalName}."
          ]
        },
        {
          "heading": "Umsatzsteuer-Identifikationsnummer",
          "body": [
            "{taxIdLabel}: {taxId} (Umsatzsteuer-Identifikationsnummer gemäß §27a Umsatzsteuergesetz, sofern vorhanden)."
          ]
        },
        {
          "heading": "Verbraucherstreitbeilegung / Universalschlichtungsstelle",
          "body": [
            "Gemäß §36 Verbraucherstreitbeilegungsgesetz (VSBG) erklären wir: Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen."
          ]
        },
        {
          "heading": "Haftung für Inhalte und Links",
          "body": [
            "Als Diensteanbieter sind wir gemäß §7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.",
            "Für die Inhalte externer Links sind ausschließlich deren Betreiber verantwortlich. Zum Zeitpunkt der Verlinkung waren keine rechtswidrigen Inhalte erkennbar."
          ]
        }
      ]
    },
    "widerruf": {
      "title": "Widerrufsbelehrung",
      "updated": "Juli 2026",
      "intro": "Verbrauchern steht ein gesetzliches Widerrufsrecht zu. Nachfolgend informieren wir Sie gemäß dem gesetzlichen Muster (Anlage 1 zu Art. 246a §1 Abs. 2 Satz 1 Nr. 1 EGBGB) über die Voraussetzungen und Folgen des Widerrufs. Ein Verbraucher ist jede natürliche Person, die ein Rechtsgeschäft zu Zwecken abschließt, die überwiegend weder ihrer gewerblichen noch ihrer selbständigen beruflichen Tätigkeit zugerechnet werden können.",
      "sections": [
        {
          "heading": "Widerrufsrecht",
          "body": [
            "Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen.",
            "Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag, an dem Sie oder ein von Ihnen benannter Dritter, der nicht der Beförderer ist, die Waren in Besitz genommen haben bzw. hat. Haben Sie mehrere Waren im Rahmen einer einheitlichen Bestellung bestellt, die getrennt geliefert werden, beträgt die Frist vierzehn Tage ab dem Tag, an dem Sie oder ein von Ihnen benannter Dritter, der nicht der Beförderer ist, die letzte Ware in Besitz genommen haben bzw. hat.",
            "Um Ihr Widerrufsrecht auszuüben, müssen Sie uns ({legalName}, {addressInline}, E-Mail: {email}, Telefon: {phone}) mittels einer eindeutigen Erklärung (z. B. ein mit der Post versandter Brief oder eine E-Mail) über Ihren Entschluss, diesen Vertrag zu widerrufen, informieren. Sie können dafür das beigefügte Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist.",
            "Ab Juni 2026 können Sie den Widerruf auch online über die von uns bereitgestellte Widerrufsfunktion (Widerrufsbutton gemäß §356a BGB) ausüben.",
            "Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über die Ausübung des Widerrufsrechts vor Ablauf der Widerrufsfrist absenden."
          ]
        },
        {
          "heading": "Folgen des Widerrufs",
          "body": [
            "Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von Ihnen erhalten haben, einschließlich der Lieferkosten (mit Ausnahme der zusätzlichen Kosten, die sich daraus ergeben, dass Sie eine andere Art der Lieferung als die von uns angebotene, günstigste Standardlieferung gewählt haben), unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über Ihren Widerruf dieses Vertrags bei uns eingegangen ist.",
            "Für diese Rückzahlung verwenden wir dasselbe Zahlungsmittel, das Sie bei der ursprünglichen Transaktion eingesetzt haben, es sei denn, mit Ihnen wurde ausdrücklich etwas anderes vereinbart; in keinem Fall werden Ihnen wegen dieser Rückzahlung Entgelte berechnet.",
            "Wir können die Rückzahlung verweigern, bis wir die Waren wieder zurückerhalten haben oder bis Sie den Nachweis erbracht haben, dass Sie die Waren zurückgesandt haben, je nachdem, welches der frühere Zeitpunkt ist.",
            "Sie haben die Waren unverzüglich und in jedem Fall spätestens binnen vierzehn Tagen ab dem Tag, an dem Sie uns über den Widerruf dieses Vertrags unterrichten, an uns zurückzusenden oder zu übergeben. Die Frist ist gewahrt, wenn Sie die Waren vor Ablauf der Frist von vierzehn Tagen absenden.",
            "Sie tragen die unmittelbaren Kosten der Rücksendung der Waren. Bei Waren, die aufgrund ihrer Beschaffenheit nicht normal mit der Post zurückgesandt werden können (z. B. Container, Anhänger oder Saunen), betragen die Kosten der Rücksendung schätzungsweise höchstens den auf der jeweiligen Produktseite ausgewiesenen Speditions- bzw. Frachtbetrag.",
            "Sie müssen für einen etwaigen Wertverlust der Waren nur aufkommen, wenn dieser Wertverlust auf einen zur Prüfung der Beschaffenheit, Eigenschaften und Funktionsweise der Waren nicht notwendigen Umgang mit ihnen zurückzuführen ist."
          ]
        },
        {
          "heading": "Ausschluss des Widerrufsrechts",
          "body": [
            "Das Widerrufsrecht besteht nicht bei Verträgen zur Lieferung von Waren, die nicht vorgefertigt sind und für deren Herstellung eine individuelle Auswahl oder Bestimmung durch den Verbraucher maßgeblich ist oder die eindeutig auf die persönlichen Bedürfnisse des Verbrauchers zugeschnitten sind (§312g Abs. 2 Nr. 1 BGB). Hierzu zählen insbesondere maßangefertigte Container, Saunen sowie nach Kundenspezifikation gefertigte Anhänger und Ausrüstung. Auf diesen Ausschluss weisen wir vor der Bestellung deutlich hin."
          ]
        },
        {
          "heading": "Muster-Widerrufsformular",
          "body": [
            "(Wenn Sie den Vertrag widerrufen wollen, dann füllen Sie bitte dieses Formular aus und senden Sie es zurück.)",
            "An {legalName}, {addressInline}, E-Mail: {email}:",
            "Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über den Kauf der folgenden Waren (*) / die Erbringung der folgenden Dienstleistung (*)",
            "Bestellt am (*) / erhalten am (*):",
            "Name des/der Verbraucher(s):",
            "Anschrift des/der Verbraucher(s):",
            "Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier):",
            "Datum:",
            "(*) Unzutreffendes streichen."
          ]
        }
      ]
    }
  },
  "AU": {
    "returns": {
      "title": "Returns & Refunds Policy",
      "updated": "July 2026",
      "intro": "At {brand}, operated by {legalName} ({taxIdLabel} {taxId}), we want you to be satisfied with every purchase. This policy explains your rights when goods are faulty and our voluntary change-of-mind arrangements. Nothing in this policy limits or excludes the rights and remedies you have under the Australian Consumer Law (ACL). If you have questions, contact us at {email} or {phone}.",
      "sections": [
        {
          "heading": "Your Rights Under the Australian Consumer Law",
          "body": [
            "Our goods come with guarantees that cannot be excluded under the Australian Consumer Law. These consumer guarantees apply automatically and in addition to any voluntary policy or warranty we offer.",
            "You are entitled to a replacement or refund for a major failure and compensation for any other reasonably foreseeable loss or damage. You are also entitled to have the goods repaired or replaced if the goods fail to be of acceptable quality and the failure does not amount to a major failure.",
            "Goods must be of acceptable quality, fit for any purpose we or the manufacturer stated or that you made known to us before purchase, and match their description, sample or demonstration model. Signs or terms stating 'no refunds' or 'no returns on sale items' are unlawful and do not remove these rights."
          ]
        },
        {
          "heading": "Major vs Minor Failures",
          "body": [
            "A failure is major when the goods would not have been purchased by a reasonable consumer aware of the fault, differ significantly from their description, are substantially unfit for their normal purpose (and cannot easily be made fit within a reasonable time), or are unsafe. For a major failure, the choice of a refund or an identical replacement is yours.",
            "For a minor failure that can be put right, we may choose to repair the goods within a reasonable time rather than provide a refund or replacement. If we cannot repair the goods within a reasonable time, you may then reject them and choose a refund or replacement.",
            "Where a remedy applies, you are also entitled to be compensated for any reasonably foreseeable consequential loss caused by the failure."
          ]
        },
        {
          "heading": "Faulty or Damaged Goods",
          "body": [
            "If your item is faulty, damaged, incorrectly supplied or not as described, contact us as soon as possible at {email} with your order number, a description of the problem and photographs where relevant.",
            "We will assess the claim and arrange the appropriate remedy under the consumer guarantees. Where a return is required to assess or remedy the fault, we will cover the reasonable cost of returning the goods.",
            "Approved refunds for faulty goods are processed to your original payment method within {refundDays} of the remedy being agreed."
          ]
        },
        {
          "heading": "Change-of-Mind Returns",
          "body": [
            "There is no cooling-off period for most retail purchases under Australian law, and we are not legally required to accept change-of-mind returns. As a courtesy, we voluntarily accept them within {returnDays} of delivery, subject to the conditions below, and we honour this offer once it is made.",
            "To be eligible, goods must be unused, in as-new resalable condition, and returned in their original undamaged packaging with all accessories, manuals and included parts. Proof of purchase is required.",
            "Change-of-mind returns are at your cost: you are responsible for return shipping and for the goods until they reach us safely. A restocking fee may apply to oversized, heavy or freight items (see below)."
          ]
        },
        {
          "heading": "Restocking Fees and Non-Returnable Items",
          "body": [
            "For change-of-mind returns of oversized or heavy freight goods (such as containers, trailers, saunas and large machinery), a restocking fee of up to a reasonable percentage of the item price may be deducted to cover freight, handling and reconditioning. This does not apply to faulty goods.",
            "Custom-made, made-to-order, cut-to-size and special-order items are final sale and cannot be returned for change of mind, because they cannot be resold. This does not affect your consumer guarantee rights if such items are faulty.",
            "Gift cards, hygiene-sensitive items once opened, and clearance items sold 'as inspected' with a disclosed fault are not eligible for change-of-mind return, but remain covered by the consumer guarantees where those guarantees apply."
          ]
        },
        {
          "heading": "How to Start a Return",
          "body": [
            "Contact {email} or {phone} to request a return authorisation before sending anything back. We will confirm the return address and, for freight items, help arrange suitable transport.",
            "Package goods securely to prevent transit damage. Returns received damaged due to inadequate packaging may have the refund reduced accordingly.",
            "Once your return is received and inspected, we will notify you of the outcome and process any approved refund within {refundDays}."
          ]
        }
      ]
    },
    "shipping": {
      "title": "Shipping & Delivery Policy",
      "updated": "July 2026",
      "intro": "{brand} ({legalName}, {taxIdLabel} {taxId}) ships equipment and heavy goods across {region}. This policy explains delivery methods, timeframes, freight handling and your obligations on delivery. For enquiries contact {email} or {phone}.",
      "sections": [
        {
          "heading": "Dispatch and Delivery Timeframes",
          "body": [
            "Orders are typically processed within a few business days of cleared payment. Estimated delivery timeframes are provided at checkout and in your confirmation email and are estimates only, not guarantees.",
            "Delivery times vary with your location, the size and weight of the goods, carrier schedules and stock availability. Remote and regional {region} deliveries may take longer.",
            "If we become aware of a significant delay, we will contact you using the details on your order."
          ]
        },
        {
          "heading": "Shipping Costs",
          "body": [
            "Shipping is calculated at checkout based on the item's size, weight and destination. All prices displayed include GST at 10%; freight charges also include GST where applicable.",
            "Oversized and heavy items (containers, trailers, saunas, large machinery) are quoted as freight and may require a tail-lift truck, crane, forklift or all-terrain delivery at additional cost, which we will confirm before dispatch.",
            "You are responsible for ensuring the delivery site is accessible and that any equipment needed to unload is available where the freight service does not include unloading."
          ]
        },
        {
          "heading": "Freight and Heavy Goods Delivery",
          "body": [
            "For freight deliveries, please ensure someone authorised is present to receive and inspect the goods. Kerbside delivery is standard for many large items unless an unloading service is arranged and paid for in advance.",
            "Confirm that access roads, gates and the placement area can accommodate the delivery vehicle and the dimensions of the goods. Redelivery or failed-delivery fees charged by the carrier due to inaccessible sites or no one being present may be passed on to you.",
            "Title in the goods and risk of loss or damage pass to you on delivery to the nominated address."
          ]
        },
        {
          "heading": "Inspection on Delivery and Damage Claims",
          "body": [
            "Inspect all goods at the time of delivery before signing. Where possible, note any visible damage, shortage or defect on the carrier's delivery documentation, or sign as 'unexamined' or 'subject to inspection' if you are not able to inspect fully.",
            "Report any transit damage, shortage or missing items to us at {email} within 48 to 72 hours of delivery, including photographs and your order number. Prompt reporting allows us to lodge a carrier claim and arrange a remedy.",
            "This inspection window is to help resolve transit issues quickly; it does not limit your rights under the Australian Consumer Law consumer guarantees, which continue to apply regardless."
          ]
        },
        {
          "heading": "Delivery Address and Undeliverable Parcels",
          "body": [
            "Please ensure your delivery address and contact details are complete and accurate. We are not responsible for delays or non-delivery caused by incorrect address information supplied by you.",
            "If goods are returned to us as undeliverable, we will contact you to arrange redelivery, which may incur additional freight charges.",
            "Where a signature or age verification is required by the carrier, delivery may be delayed if this cannot be completed."
          ]
        }
      ]
    },
    "terms": {
      "title": "Terms & Conditions of Sale",
      "updated": "July 2026",
      "intro": "These Terms govern your use of the {brand} website and your purchases from {legalName} ({taxIdLabel} {taxId}), of {addressInline}. By placing an order you agree to these Terms. They operate together with, and do not exclude, your rights under the Australian Consumer Law. Contact us at {email} or {phone}.",
      "sections": [
        {
          "heading": "About Us and These Terms",
          "body": [
            "{brand} is operated by {legalName} ({taxIdLabel} {taxId}), located at {addressInline}. These Terms, together with our Returns, Shipping, Privacy, Payment, Warranty, Cancellation and Cookies policies, form the agreement between you and us.",
            "We may update these Terms from time to time. The version in effect at the time you place an order applies to that order.",
            "If any provision of these Terms is found to be unenforceable, the remaining provisions continue in full force."
          ]
        },
        {
          "heading": "Orders and Acceptance",
          "body": [
            "Placing an order is an offer to purchase. A contract is formed only when we send you an order confirmation or dispatch the goods, whichever occurs first.",
            "We reserve the right to decline or cancel an order, including where goods are unavailable, where there is a pricing or description error, or where we suspect fraud. If we cancel an order you have paid for, we will refund you in full.",
            "You are responsible for ensuring that the goods you order are suitable for your intended use and comply with any regulatory or licensing requirements applicable to you."
          ]
        },
        {
          "heading": "Prices, GST and Payment",
          "body": [
            "All prices are in Australian dollars and include GST at 10% unless stated otherwise. Freight and optional services are additional and shown before you confirm your order.",
            "Payment is due at the time of order unless we have agreed alternative terms in writing. Where account or invoice terms are agreed, payment is due within {paymentTermsDays} of the invoice date.",
            "We may withhold dispatch until payment has cleared. Prices are subject to change, but changes do not affect orders we have already accepted."
          ]
        },
        {
          "heading": "Product Information and Availability",
          "body": [
            "We take care to describe goods accurately, including specifications, dimensions and images. Minor variations in colour, finish or specification may occur, and manufacturers may update products without notice.",
            "Stock availability is not guaranteed until your order is accepted. If an item becomes unavailable after acceptance, we will contact you to arrange an alternative, backorder or refund.",
            "Where goods require assembly, installation, licensing, registration or compliance certification, this is your responsibility unless we expressly agree otherwise in writing."
          ]
        },
        {
          "heading": "Title and Risk",
          "body": [
            "Risk in the goods passes to you on delivery. Title in the goods remains with us until we have received payment in full.",
            "Until title passes, you must store the goods so they are identifiable as ours and not create any security interest over them.",
            "We may register a security interest in respect of goods supplied on credit under the Personal Property Securities Act 2009 (Cth)."
          ]
        },
        {
          "heading": "Liability",
          "body": [
            "Nothing in these Terms excludes, restricts or modifies any consumer guarantee, right or remedy conferred by the Australian Consumer Law that cannot lawfully be excluded.",
            "Where our liability can be limited by law for goods or services not ordinarily acquired for personal, domestic or household use, our liability is limited, at our option, to replacing or repairing the goods, resupplying the services, or paying the cost of doing so.",
            "To the extent permitted by law, we are not liable for indirect or consequential loss arising from misuse, incorrect installation, failure to follow instructions, or normal wear and tear."
          ]
        },
        {
          "heading": "Governing Law",
          "body": [
            "These Terms are governed by the laws applying in {region}, Australia, and the parties submit to the jurisdiction of the courts of that place.",
            "These Terms apply in addition to, and are not intended to override, the mandatory protections of the Competition and Consumer Act 2010 (Cth) and the Australian Consumer Law."
          ]
        }
      ]
    },
    "privacy": {
      "title": "Privacy Policy",
      "updated": "July 2026",
      "intro": "{legalName} ({taxIdLabel} {taxId}), trading as {brand}, is committed to protecting your personal information in accordance with the Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs). This policy explains what we collect, why, how we use and protect it, and your rights. For privacy enquiries contact us at {email}, {phone} or {addressInline}.",
      "sections": [
        {
          "heading": "Information We Collect",
          "body": [
            "We collect personal information you provide when you create an account, place an order, request a quote, contact support or subscribe to marketing. This may include your name, delivery and billing address, email, phone number and order history.",
            "We collect limited payment information as needed to process transactions. Full card numbers are handled by our payment processor and are not stored on our systems.",
            "We also collect technical information automatically when you use our website, such as your IP address, device and browser type, and pages viewed, including through cookies and similar technologies."
          ]
        },
        {
          "heading": "Why We Collect and How We Use It",
          "body": [
            "We collect personal information so we can process and deliver your orders, provide customer service and warranty support, manage your account, and meet our legal and tax obligations.",
            "With your consent or as otherwise permitted, we may use your contact details to send you order updates, service messages and marketing about products that may interest you. You can opt out of marketing at any time.",
            "We only use your personal information for the purposes for which it was collected, for directly related purposes you would reasonably expect, or as required or authorised by law."
          ]
        },
        {
          "heading": "Disclosure of Your Information",
          "body": [
            "We disclose personal information to third parties who help us operate our business, including freight and delivery carriers, payment processors, IT and hosting providers, and professional advisers, on the basis that they protect it.",
            "We may disclose information where required or authorised by law, to enforce our terms, or to protect our rights, property or safety or that of others.",
            "Some service providers may store or process data outside Australia. Where this occurs, we take reasonable steps to ensure your information is handled consistently with the APPs."
          ]
        },
        {
          "heading": "Data Security",
          "body": [
            "We take reasonable steps to protect personal information from misuse, interference, loss, and unauthorised access, modification or disclosure, using technical and organisational safeguards including encryption in transit and access controls.",
            "No method of transmission or storage is completely secure, but we work to maintain appropriate protections and to respond promptly to any security incident.",
            "We retain personal information only for as long as needed for the purposes described or as required by law, and then take reasonable steps to destroy or de-identify it."
          ]
        },
        {
          "heading": "Access, Correction and Complaints",
          "body": [
            "You may request access to the personal information we hold about you and ask us to correct it if it is inaccurate, out of date or incomplete. Contact us at {email} and we will respond within a reasonable time.",
            "If you have a privacy concern or complaint, please contact us first so we can investigate and respond. We aim to resolve complaints promptly and fairly.",
            "If you are not satisfied with our response, you may contact the Office of the Australian Information Commissioner (OAIC) at oaic.gov.au or on 1300 363 992."
          ]
        }
      ]
    },
    "payment": {
      "title": "Payment & Security Policy",
      "updated": "July 2026",
      "intro": "This policy explains how {brand} ({legalName}, {taxIdLabel} {taxId}) accepts and secures payments. All prices are in Australian dollars and include GST at 10%. For billing questions contact {email} or {phone}.",
      "sections": [
        {
          "heading": "Accepted Payment Methods",
          "body": [
            "We accept major credit and debit cards and other payment methods shown at checkout. Payment options may vary depending on order value and product type.",
            "For high-value or freight orders, we may offer bank transfer or agreed account terms. Where account terms are approved, payment is due within {paymentTermsDays} of the invoice date.",
            "Your order is confirmed and dispatched once payment has been authorised and cleared."
          ]
        },
        {
          "heading": "Pricing and GST",
          "body": [
            "All displayed prices include GST at 10% unless otherwise stated, and are shown in Australian dollars. A tax invoice showing our {taxIdLabel} ({taxId}) is provided for your records.",
            "Freight, unloading and optional services are itemised separately before you confirm payment.",
            "We correct pricing errors where they occur; if a genuine error affects your order, we will contact you before proceeding or offer a refund."
          ]
        },
        {
          "heading": "Payment Security",
          "body": [
            "Our website uses TLS/SSL encryption to protect information transmitted during checkout. Payments are processed through a PCI-DSS compliant payment provider.",
            "Card details are entered directly into our processor's secure environment. We do not store full card numbers on our systems, and full card data is not accessible to our staff.",
            "We may use fraud-prevention checks and may request additional verification for certain orders to protect you and us against unauthorised transactions."
          ]
        },
        {
          "heading": "Failed or Disputed Payments",
          "body": [
            "If a payment is declined or reversed, we may hold or cancel the affected order until valid payment is received.",
            "If you believe a charge is incorrect, contact us at {email} promptly so we can investigate. Approved refunds are returned to your original payment method.",
            "Please do not send full card details by email or unsecured message; contact us and we will provide a secure way to complete payment."
          ]
        }
      ]
    },
    "warranty": {
      "title": "Warranty Policy",
      "updated": "July 2026",
      "intro": "{brand} ({legalName}, {taxIdLabel} {taxId}) stands behind the equipment we sell. This policy explains any voluntary warranty we or the manufacturer provide and how it works alongside your automatic rights under the Australian Consumer Law. For warranty support contact {email} or {phone}.",
      "sections": [
        {
          "heading": "Your Australian Consumer Law Rights Are Preserved",
          "body": [
            "Our goods come with guarantees that cannot be excluded under the Australian Consumer Law. You are entitled to a replacement or refund for a major failure and compensation for any other reasonably foreseeable loss or damage. You are also entitled to have the goods repaired or replaced if the goods fail to be of acceptable quality and the failure does not amount to a major failure.",
            "Any voluntary warranty described below is in addition to, and does not limit, these consumer guarantees. The benefits of a voluntary warranty are separate from and additional to your statutory rights.",
            "You may pursue a remedy under the consumer guarantees even if a voluntary warranty period has expired, provided the goods have not lasted a reasonable time given their type, price and use."
          ]
        },
        {
          "heading": "Voluntary Warranty Cover",
          "body": [
            "Many products carry a voluntary warranty from us or the manufacturer covering defects in materials and workmanship for a stated period. The applicable period and terms are shown on the product page, packaging or accompanying documentation.",
            "Under the voluntary warranty, we or the manufacturer will, at our option, repair or replace goods found to be defective within the warranty period, or supply equivalent goods where the original is unavailable.",
            "Manufacturer warranties may be administered directly by the manufacturer; we can help you make a claim and will direct you to the correct process."
          ]
        },
        {
          "heading": "What Is Not Covered by the Voluntary Warranty",
          "body": [
            "The voluntary warranty does not cover normal wear and tear, consumable parts, damage from misuse, accident, neglect, incorrect installation or storage, unauthorised modification or repair, or failure to follow the manufacturer's instructions and maintenance schedule.",
            "Damage caused by use beyond the product's rated capacity, commercial use of goods sold for domestic use (or vice versa) where stated, and cosmetic wear that does not affect function are also excluded.",
            "These exclusions apply only to the voluntary warranty and do not affect your non-excludable rights under the Australian Consumer Law."
          ]
        },
        {
          "heading": "How to Make a Warranty Claim",
          "body": [
            "To claim, contact us at {email} or {phone} with your proof of purchase, the product details and a description of the fault, including photographs or video where helpful.",
            "We may ask you to return the goods, or arrange inspection or collection for larger items. For faults covered by the consumer guarantees, we will cover the reasonable cost of returning the goods.",
            "You are responsible for any expense of claiming under a voluntary warranty (such as transport for change-of-preference issues), except where the Australian Consumer Law requires us to bear those costs."
          ]
        }
      ]
    },
    "cancellation": {
      "title": "Cancellation Policy",
      "updated": "July 2026",
      "intro": "This policy explains how you can cancel an order with {brand} ({legalName}, {taxIdLabel} {taxId}) and any charges that may apply. It works alongside your rights under the Australian Consumer Law and our Returns Policy. Contact {email} or {phone} to request a cancellation.",
      "sections": [
        {
          "heading": "Cancelling Before Dispatch",
          "body": [
            "You may request to cancel an order before it has been dispatched by contacting us as soon as possible at {email} or {phone} with your order number.",
            "If we can stop the order before dispatch, we will cancel it and refund you in full to your original payment method within {refundDays}.",
            "Cancellation requests are actioned during business hours; an order may already be in dispatch when your request reaches us."
          ]
        },
        {
          "heading": "Cancelling After Dispatch",
          "body": [
            "Once an order has been dispatched, it cannot be cancelled in transit. If you no longer want the goods, our voluntary change-of-mind Returns Policy may apply once you receive them, within {returnDays} of delivery and subject to its conditions.",
            "For change-of-mind cancellations after dispatch of oversized or freight goods, outbound and return freight costs and a restocking fee may be deducted from your refund.",
            "These arrangements do not affect your rights if the goods are faulty, in which case the consumer guarantees apply."
          ]
        },
        {
          "heading": "Custom and Made-to-Order Items",
          "body": [
            "Custom-made, made-to-order, cut-to-size and special-order goods cannot be cancelled once production or procurement has begun, because they cannot be resold.",
            "Where such an order can still be cancelled, any costs already incurred (materials, labour, supplier deposits) may be deducted from your refund.",
            "This does not affect your Australian Consumer Law rights if a custom item is faulty or not as described."
          ]
        },
        {
          "heading": "Cancellations by Us",
          "body": [
            "We may cancel an order where goods are unavailable, where there has been a pricing or description error, or where we reasonably suspect fraud or a breach of our Terms.",
            "If we cancel an order you have paid for, we will refund you in full to your original payment method within {refundDays}.",
            "We will contact you using your order details to explain the cancellation and discuss alternatives where available."
          ]
        }
      ]
    },
    "cookies": {
      "title": "Cookies Policy",
      "updated": "July 2026",
      "intro": "This policy explains how {brand} ({legalName}, {taxIdLabel} {taxId}) uses cookies and similar technologies on our website. It should be read together with our Privacy Policy. For questions contact {email}.",
      "sections": [
        {
          "heading": "What Cookies Are",
          "body": [
            "Cookies are small text files placed on your device when you visit a website. They help the site function, remember your preferences and understand how the site is used.",
            "We also use similar technologies such as pixels, tags and local storage, which we refer to collectively as cookies in this policy.",
            "Cookies may be set by us (first-party) or by third parties whose services we use (third-party)."
          ]
        },
        {
          "heading": "Types of Cookies We Use",
          "body": [
            "Essential cookies are necessary for the website to work, including keeping you signed in, remembering your cart and processing checkout securely. These cannot be switched off in our systems.",
            "Functional cookies remember choices such as region or display preferences to improve your experience.",
            "Analytics and performance cookies help us understand how visitors use the site so we can improve it. Advertising cookies, where used, help us show relevant offers and measure campaigns."
          ]
        },
        {
          "heading": "Managing Your Cookie Preferences",
          "body": [
            "You can control and delete cookies through your browser settings, including blocking or removing cookies already stored. Blocking essential cookies may affect how the website functions.",
            "Where required, we present a cookie notice or preference tool so you can accept or decline non-essential cookies.",
            "Your choices are stored so we can respect them on future visits; clearing your cookies may reset these preferences."
          ]
        },
        {
          "heading": "Third-Party Cookies and More Information",
          "body": [
            "Some cookies are set by third-party providers, such as analytics and payment or fraud-prevention services, and are subject to those providers' own privacy and cookie policies.",
            "For more detail on how we handle the personal information collected via cookies, see our Privacy Policy.",
            "If you have any questions about our use of cookies, contact us at {email}."
          ]
        }
      ]
    }
  }
};
