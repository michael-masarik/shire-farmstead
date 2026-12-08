import type React from "react";
import { PLL } from "@/components/Buttons";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "./ui/accordion";

interface Faq {
	title: string;
	id: number;
	content: React.ReactNode[];
}

const workshopFaqs: Faq[] = [
	{
		id: 1,
		title: "What is Plumfield Living Books Library",
		content: [
			<p>Learn more about Plumfield Living Books Library</p>,
			<div className="pb-4">
				<PLL />
			</div>,
		],
	},
	{
		id: 2,
		title: "Where are you located?",
		content: [
			<p>
				We are located on South Chase Road in Pulaski, WI., 20 minutes Northwest
				of Green Bay.
			</p>,
		],
	},
	{
		id: 3,
		title: "What kind of handicrafts classes do you teach?",
		content: [
			<p>
				A wide range of tradition handcrafts for older learners as well as some
				arts and crafts for younger learners. This includes:
			</p>,
			<ul className="list-disc">
				<li>Woodworking</li>
				<li>Leatherworking</li>
				<li>Wood Burning</li>
				<li>Needle Felting</li>
				<li>Crochet</li>
				<li>Knitting</li>
				<li>Handsewing</li>
				<li>Quilting</li>
				<li>Weaving</li>
				<li>Candle Making</li>
				<li>Kitchen Crafts with Herbs</li>
				<li>Embroidery</li>
			</ul>,
		],
	},
	{
		id: 4,
		title: "How do I register for handicraft classes?",
		content: [
			<p>
				Email us at{" "}
				<a href="mailto:shirefarmstead@gmail.com">shirefarmstead@gmail.com</a>{" "}
				to learn more{" "}
			</p>,
		],
	},
	{
		id: 5,
		title: "I’m interested in teaching a handicraft. Can I partner with you?",
		content: [
			<p>
				We would love to hear what you have in mind. Please email{" "}
				<a href="mailto:shirefarmstead@gmail.com">shirefarmstead@gmail.com</a>{" "}
				and tell us a little about your craft and your idea for a workshop.
			</p>,
		],
	},
	{
		id: 6,
		title: "What are your plans for the future?",
		content: [
			<p>
				We hope to build a schoolhouse on the Maternoski homestead, owned and
				run by our family. It would give the Shire a dedicated place to welcome
				families, teach handicrafts, and make room for other classes and clubs.
				We’ll share more as plans develop.
			</p>,
		],
	},
];
export const WorkshopFAQ = () => (
	<Accordion className="border rounded-md p-4 bg-card">
		<h2>FAQs</h2>
		{workshopFaqs.map((itm) => (
			<AccordionItem key={itm.id} className="border-b last:border-b-0 ">
				<AccordionTrigger>{itm.title}</AccordionTrigger>
				<AccordionContent>{itm.content}</AccordionContent>
			</AccordionItem>
		))}
	</Accordion>
);
