import type React from "react";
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
		title: "What ages do you teach?",
		content: [
			<p>
				The ages we can welcome depend on the project and the skills involved.
				Many handicrafts require hand-eye coordination and the ability to follow
				complex steps, so those classes usually have minimum age requirements.
			</p>,
			<p>
				We also want to nurture a love of making things in younger children, so
				we make a point of offering arts and crafts for them each semester.
			</p>,
		],
	},
	{
		id: 2,
		title: "How do I enroll in a class?",
		content: [
			<p>
				Please email{" "}
				<a href="mailto:shirefarmstead@gmail.com">shirefarmstead@gmail.com</a>{" "}
				to ask about current enrollment opportunities and future classes. We
				would be glad to share what is available.
			</p>,
		],
	},
	{
		id: 3,
		title: "Who teaches the classes?",
		content: [
			<p>
				Our workshops are taught by skilled makers who enjoy sharing what they
				know. Depending on the class, teachers may include grandparents,
				parents, and sometimes students. We love seeing generations learn
				alongside one another.
			</p>,
		],
	},
	{
		id: 4,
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
		id: 5,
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
