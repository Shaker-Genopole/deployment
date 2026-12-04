// Recorded walkthroughs of the verification console (frontend/scripts/record-demos.mjs).
// Generated from frontend/src/features/landing/use-cases.ts and clips.json: regenerate when the clips change.
export interface DemoClip {
  id: string;
  name: string;
  title: string;
  summary: string;
  duration: number;
  steps: { t: number; title: string; text: string }[];
}

export const demos: DemoClip[] = [
  {
    "id": "negotiate",
    "name": "Choose a provider",
    "title": "Choose a provider without seeing its price list",
    "summary": "The hospital publishes what it needs. Providers prove that a committed offer meets every constraint, and the figures behind it stay theirs.",
    "duration": 26.07,
    "steps": [
      {
        "t": 0,
        "title": "Publish the requirements",
        "text": "Storage, latency, cost and CPU limits go out as one request."
      },
      {
        "t": 3.43,
        "title": "Offers stay sealed",
        "text": "Each offer is only a commitment. The hospital cannot read it."
      },
      {
        "t": 5.96,
        "title": "Prove it qualifies",
        "text": "MedEdge Cloud proves all four constraints hold for its offer."
      },
      {
        "t": 11.41,
        "title": "Select the offer",
        "text": "Only a qualified offer can be selected."
      },
      {
        "t": 16.15,
        "title": "Turn it into an agreement",
        "text": "The hospital proposes terms and reserves the reward escrow."
      }
    ]
  },
  {
    "id": "handover",
    "name": "Hand over and sign",
    "title": "Agree on the installation before anyone is measured",
    "summary": "Both parties sign off the devices, the measurement policy and the gateway key. Money is committed on each side before the first period starts.",
    "duration": 30.2,
    "steps": [
      {
        "t": 0,
        "title": "Confirm the installation",
        "text": "The provider signs off two glucose monitors and their gateway."
      },
      {
        "t": 3.93,
        "title": "Accept the key and the policy",
        "text": "The hospital keeps the signing key and accepts the update limit of 300 s."
      },
      {
        "t": 8.8,
        "title": "Propose the terms",
        "text": "Three periods, 2 SUI reward, 5 SUI penalty. Escrow is reserved."
      },
      {
        "t": 17.39,
        "title": "Accept and lock collateral",
        "text": "The provider puts 15 SUI behind its promise."
      },
      {
        "t": 23.75,
        "title": "The agreement is live",
        "text": "Escrow and collateral are visible to every party."
      }
    ]
  },
  {
    "id": "comply",
    "name": "Prove compliance",
    "title": "Get paid for a period nobody else can read",
    "summary": "A measured ICU period becomes signed evidence, the evidence becomes a proof, and the proof releases the reward. The readings never leave the parties that produced them.",
    "duration": 34.6,
    "steps": [
      {
        "t": 0,
        "title": "Measure one period",
        "text": "The hospital gateway records 180 expected ECG samples."
      },
      {
        "t": 5.79,
        "title": "Seal the evidence",
        "text": "The complete manifest is reconciled and its root is signed."
      },
      {
        "t": 13.21,
        "title": "Generate the proof",
        "text": "The provider proves all three conditions hold for that exact root."
      },
      {
        "t": 22.04,
        "title": "Verify the statement",
        "text": "Eight public inputs are all the verifier receives."
      },
      {
        "t": 25.27,
        "title": "Release the reward",
        "text": "2 SUI moves from escrow to the provider."
      }
    ]
  },
  {
    "id": "breach",
    "name": "Compensate a breach",
    "title": "A late period cannot be proven, so it pays the hospital",
    "summary": "Slow delivery is sealed like any other evidence. No valid proof exists for it, and once the proof window closes the hospital claims its compensation.",
    "duration": 35.13,
    "steps": [
      {
        "t": 0,
        "title": "Delivery slows down",
        "text": "A quarter of the samples arrive after the 2 s bound."
      },
      {
        "t": 5.7,
        "title": "Record the breach",
        "text": "Latency quorum is 75 %, below the agreed 95 %."
      },
      {
        "t": 13.01,
        "title": "No proof can be built",
        "text": "The provider has no witness that satisfies the circuit."
      },
      {
        "t": 20.72,
        "title": "Claim after the deadline",
        "text": "The proof window closes and the claim opens to the hospital."
      },
      {
        "t": 27.88,
        "title": "Penalty and refund paid",
        "text": "5 SUI from collateral and the 2 SUI reward go back, once."
      }
    ]
  },
  {
    "id": "impostor",
    "name": "Refuse foreign data",
    "title": "Data from another hospital stops at the gateway",
    "summary": "A stream that looks healthy but comes from Hospital C is refused. It can be neither sealed nor proven, so it can never earn a reward under this agreement.",
    "duration": 32.83,
    "steps": [
      {
        "t": 0,
        "title": "A foreign stream arrives",
        "text": "Samples come from a source that was never enrolled."
      },
      {
        "t": 5.49,
        "title": "Every receipt is refused",
        "text": "All 180 events are kept with the reason they were rejected."
      },
      {
        "t": 8.71,
        "title": "Nothing to seal",
        "text": "The oracle will not attest an unregistered source."
      },
      {
        "t": 15.21,
        "title": "Nothing to prove",
        "text": "Without a signed root the prover has nothing to bind to."
      },
      {
        "t": 22.35,
        "title": "The attempt is on record",
        "text": "The auditor sees it next to every other decision."
      }
    ]
  },
  {
    "id": "outage",
    "name": "Review an outage",
    "title": "A gateway outage is reviewed, not billed",
    "summary": "Missing evidence says nothing about the service. The period is held, both parties can open a review, and an independent auditor decides.",
    "duration": 32.03,
    "steps": [
      {
        "t": 0,
        "title": "The gateway goes quiet",
        "text": "No samples are recorded for the whole window."
      },
      {
        "t": 7.18,
        "title": "The result is unknown",
        "text": "Conditions are neither passed nor breached. Claims stay closed."
      },
      {
        "t": 11.78,
        "title": "The provider asks for a review",
        "text": "The period is paused with a stated reason."
      },
      {
        "t": 19.74,
        "title": "The auditor excludes it",
        "text": "No reward and no penalty for this window."
      },
      {
        "t": 25.2,
        "title": "Kept on record",
        "text": "The excluded window stays visible to all parties."
      }
    ]
  },
  {
    "id": "audit",
    "name": "Audit in private",
    "title": "Audit the outcome without opening the data",
    "summary": "The auditor follows one period from evidence to payout using public statements alone. The witness behind the proof is closed to this workspace.",
    "duration": 23.6,
    "steps": [
      {
        "t": 0,
        "title": "Pick any period",
        "text": "Every sealed period shows its evidence and its decision."
      },
      {
        "t": 3.81,
        "title": "Read the public statement",
        "text": "Evidence root, signature, accepted key and agreed policy."
      },
      {
        "t": 6.83,
        "title": "The witness stays closed",
        "text": "Receipts, device aliases and timings are not disclosed."
      },
      {
        "t": 10.24,
        "title": "Check the proof",
        "text": "192 bytes and eight public inputs, tied to the same root."
      },
      {
        "t": 16.63,
        "title": "Follow the trail",
        "text": "Who approved, proved, claimed and closed, in order."
      }
    ]
  }
];
