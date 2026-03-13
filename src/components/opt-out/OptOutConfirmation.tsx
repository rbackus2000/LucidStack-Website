
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

type OptOutConfirmationProps = {
  email: string;
  onReset: () => void;
};

const OptOutConfirmation = ({ email, onReset }: OptOutConfirmationProps) => {
  return (
    <div className="max-w-md mx-auto">
      <Card className="bg-lucid-gray/10 border-lucid-gray/30">
        <CardHeader>
          <CardTitle className="text-white">Request Submitted</CardTitle>
          <CardDescription className="text-gray-400">Thank you for your submission</CardDescription>
        </CardHeader>
        <CardContent className="text-gray-300">
          <p>We have received your opt-out request for: {email}</p>
          <p className="mt-2">We will process your request within 30 days. You will receive a confirmation email once your request has been completed.</p>
        </CardContent>
        <CardFooter>
          <Button 
            className="bg-lucid-DEFAULT hover:bg-lucid-DEFAULT/80 text-white w-full"
            onClick={onReset}
          >
            Submit Another Request
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default OptOutConfirmation;
