interface ProductDetailsProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetails(props: ProductDetailsProps) {
  const params = await props.params;
  
  return (
    <div>
      <h2>Product Details</h2>
      <p>Product ID: {params.id}</p>
    </div>
  );
}