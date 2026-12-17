import { Link } from 'react-router';
import { usePageMeta } from '../lib/usePageMeta';

export function NotFoundPage() {
	usePageMeta({ title: 'Page not found | Seamus Robertson', description: 'That page does not exist or has not been published yet.' });
	return (
		<section className="not-found">
			<meta name="robots" content="noindex" />
			<h1>Page not found</h1>
			<p>That page doesn't exist, or it hasn't been published yet.</p>
			<p>
				<Link className="btn" to="/">Go home</Link>
			</p>
		</section>
	);
}
