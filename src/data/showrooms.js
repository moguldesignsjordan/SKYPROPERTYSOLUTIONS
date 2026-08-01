// Cabinet galleries clients visit to pick doors, finishes and hardware.
// TODO(client): replace the placeholder name/address/hours for each showroom.
// `mapsUrl` is generated from the address at render time, so updating the
// address is enough, no other edits needed.
export const showrooms = [
  {
    id: 'showroom-1',
    name: 'Cabinet Gallery One',
    address: '123 Example Ave, Detroit, MI',
    hours: 'Mon to Fri 9 to 5, Sat by appointment',
    focus: 'Full-overlay and shaker lines, quartz and granite tops on display.',
  },
  {
    id: 'showroom-2',
    name: 'Cabinet Gallery Two',
    address: '456 Example Rd, Warren, MI',
    hours: 'Mon to Sat 10 to 6',
    focus: 'Custom color matching, specialty inserts and organizer hardware.',
  },
  {
    id: 'showroom-3',
    name: 'Cabinet Gallery Three',
    address: '789 Example Blvd, Southfield, MI',
    hours: 'Mon to Fri 9 to 6, closed Sunday',
    focus: 'Budget-friendly stock lines with quick lead times.',
  },
];

export const mapsUrl = (address) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

export const cabinetSteps = [
  {
    title: 'Talk it through',
    body: 'We start with a call or an on-site visit to measure your space, set a budget range and narrow the styles worth your time.',
  },
  {
    title: 'Visit a gallery with us',
    body: 'We meet you at one of three cabinet galleries so you can open the doors, feel the finishes and compare tops side by side.',
  },
  {
    title: 'Lock in your selection',
    body: 'You pick the line, color and hardware. We handle the order, the lead times and every measurement that has to be right.',
  },
  {
    title: 'We install',
    body: 'Our own crew sets the boxes, scribes the fillers, hangs the doors and finishes the trim. No subcontracted handoffs.',
  },
];
