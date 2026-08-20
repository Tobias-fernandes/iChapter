import z from "zod";

const FirstSignInFormSchema = z.object({
  idDemolay: z
    .string({
      message: "O ID Demolay é obrigatório.",
    })
    .refine((val) => /^\d+$/.test(val), {
      message: "O ID Demolay deve conter apenas números.",
    }),
});

console.log(FirstSignInFormSchema);

const FirstSignInForm = () => {
  return <div>FirstSignInForm</div>;
};

export default FirstSignInForm;
