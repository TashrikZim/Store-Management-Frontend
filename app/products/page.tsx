import Link from 'next/link';

export default function ProductQuery() {
    return (
        <div>
            <h2>Product List</h2>
            <ul>
                <li><Link href="/product/1">Laptop (ID: 1)</Link></li>
                <li><Link href="/product/2">Mobile (ID: 2)</Link></li>
                <li><Link href="/product/100">Watch (ID: 100)</Link></li>
            </ul>
        </div>
    );
}