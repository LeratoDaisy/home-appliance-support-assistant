# Home-Appliance Support Assistant

## 1. Feature Design

The support assistant accepts customer text and an optional appliance photo. It uses natural language processing (NLP) to understand the customer's request and computer vision (CV) to inspect uploaded images.

NLP tasks include tokenisation, intent classification, named-entity recognition, and urgency analysis. These tasks help identify the appliance, the reported problem, and whether the issue may be safety-critical.

Computer vision tasks include image validation, brightness and quality checking, appliance/object recognition, and visual fault classification when the image is clear enough.

The pipeline is: customer message + optional photo → input validation → NLP tokenisation → intent classification → entity extraction → urgency analysis → CV image validation → brightness/quality check → appliance/fault analysis → combine evidence → safety and confidence checks → response or human escalation.

For example, if a customer says their fridge is leaking and attaches a photo, the assistant can identify the fault as potentially urgent, inspect the photo for useful visual evidence, and ask for any missing details before providing safe troubleshooting or escalating to a human agent.

## 2. Chatbot Design

### Intent 1: Report a Fault

Training phrases:
- My fridge is leaking water.
- My kettle has stopped working.
- The washing machine is making a strange noise.
- There is smoke coming from my microwave.
- My oven is not heating properly.
- My dishwasher is leaking underneath.

Required entities:
- Appliance type
- Fault/problem description
- Customer identifier or order number

Follow-up questions:
- What appliance are you having trouble with?
- Can you describe the fault or what happened?
- Can you provide your order number or customer reference?

### Intent 2: Check Repair or Replacement Status

Training phrases:
- What is happening with my repair?
- Can you check my replacement order?
- I want an update on my fridge repair.
- Has my replacement kettle been dispatched?
- When will the technician arrive?
- Please tell me the status of my appliance claim.

Required entities:
- Order or claim number
- Status type

Follow-up questions:
- What is your order or claim number?
- Are you checking the repair, replacement, dispatch, or technician appointment status?

### Intent 3: Request Troubleshooting Help

Training phrases:
- How can I fix my washing machine?
- What should I do if my fridge is not cooling?
- Can you help me troubleshoot my kettle?
- Why is my microwave not turning on?
- How do I fix an oven that is not heating?
- My dishwasher is not draining. What can I try?

Required entities:
- Appliance type
- Symptom/fault
- Model, when the troubleshooting is model-specific

Follow-up questions:
- Which appliance are you troubleshooting?
- What symptom or fault are you seeing?
- What is the model number, if available?

## 5. Limits and Safeguards

### 1. Image diagnosis may be inaccurate
A photo may be blurry, poorly lit, or misleading. The assistant should use confidence thresholds and request a clearer photo or additional information when visual confidence is low.

### 2. Safety-critical faults
Electrical, gas, fire, and refrigerant-related problems can be dangerous. The assistant should not provide instructions for hazardous repairs. It should give safety-first advice and escalate to a qualified human support agent when necessary. This provides a human-in-the-loop safeguard.

### 3. Customer privacy
Customer messages and photos may contain personal information. The system should collect only necessary data, use access controls and encryption, apply a defined retention period, and avoid using customer data for unrelated model training without appropriate consent and governance.
