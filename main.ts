import { mkdirSync, writeFileSync } from "node:fs";

const text = "$55,000 at the Dec 6 close. The flush to $50,700 liquidated $1.79B and cleared the leverage behind it; price reclaimed $53,000 realized price. Half-retrace of the $58,900-$50,700 drop is $54,800, and the Nov 21 low $55,111 caps the bounce. Wrong if $50,700 breaks; $48,000 next.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
