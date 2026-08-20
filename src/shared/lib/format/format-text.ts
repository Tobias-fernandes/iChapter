const FormatText = (text: string, maxLength: number = 30) => {
  const newText =
    text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
  return newText;
};

export { FormatText };
