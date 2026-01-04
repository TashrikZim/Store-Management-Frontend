interface ButtonProps {
  text: string;
}

export default function Button(props: ButtonProps) {
  return (
    <button type="submit">
      {props.text}
    </button>
  );
}