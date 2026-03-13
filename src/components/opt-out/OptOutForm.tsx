
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";

type OptOutFormProps = {
  onSubmitSuccess: (email: string) => void;
};

const OptOutForm = ({ onSubmitSuccess }: OptOutFormProps) => {
  const [email, setEmail] = useState("");
  const [reasons, setReasons] = useState<Record<string, boolean>>({
    marketing: false,
    analytics: false,
    personalization: false,
    all: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleReasonChange = (reason: string) => {
    if (reason === "all") {
      const newReasons = {
        marketing: !reasons.all,
        analytics: !reasons.all,
        personalization: !reasons.all,
        all: !reasons.all
      };
      setReasons(newReasons);
    } else {
      setReasons({
        ...reasons,
        [reason]: !reasons[reason as keyof typeof reasons],
        all: false
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast({
        title: "Email required",
        description: "Please enter your email address to continue.",
        variant: "destructive"
      });
      return;
    }
    
    if (!Object.values(reasons).some(Boolean)) {
      toast({
        title: "Selection required",
        description: "Please select at least one opt-out option.",
        variant: "destructive"
      });
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Format the email content
      const optOutOptions = Object.entries(reasons)
        .filter(([_, selected]) => selected)
        .map(([option]) => option)
        .join(", ");
      
      // Prepare email data
      const emailData = {
        to: "support@lucidstack.ai",
        subject: "Opt-Out Request",
        text: `New opt-out request from: ${email}\n\nOpt-out options selected: ${optOutOptions}\n\nRequest submitted at: ${new Date().toLocaleString()}`,
        from: email // This will likely be replaced by your service's from address
      };
      
      // Send to email service
      const response = await fetch('https://formsubmit.co/ajax/support@lucidstack.ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: "Opt-Out System",
          email: email,
          message: `Opt-out request from ${email}. Options selected: ${optOutOptions}. Submitted at: ${new Date().toLocaleString()}`
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to submit opt-out request');
      }
      
      const result = await response.json();
      console.log("Email submission result:", result);
      
      toast({
        title: "Opt-out request submitted",
        description: "Your request will be processed within 30 days.",
      });
      
      onSubmitSuccess(email);
    } catch (error) {
      console.error("Error submitting opt-out request:", error);
      toast({
        title: "Submission failed",
        description: "There was an error processing your request. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="bg-lucid-gray/10 border-lucid-gray/30">
      <CardHeader>
        <CardTitle className="text-white">Opt-Out Request</CardTitle>
        <CardDescription className="text-gray-400">Select the data processing activities you wish to opt out of</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white">Email Address</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="your@email.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-lucid-gray/30 border-lucid-gray/40 text-white"
                disabled={isSubmitting}
              />
            </div>
            
            <div className="space-y-3">
              <Label className="text-white">Opt out of:</Label>
              
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="marketing" 
                  checked={reasons.marketing}
                  onCheckedChange={() => handleReasonChange("marketing")}
                  className="bg-lucid-gray/30 border-lucid-gray/40 data-[state=checked]:bg-lucid-DEFAULT data-[state=checked]:text-white"
                />
                <label
                  htmlFor="marketing"
                  className="text-sm font-medium leading-none text-gray-300 cursor-pointer"
                >
                  Marketing Communications
                </label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="analytics" 
                  checked={reasons.analytics}
                  onCheckedChange={() => handleReasonChange("analytics")}
                  className="bg-lucid-gray/30 border-lucid-gray/40 data-[state=checked]:bg-lucid-DEFAULT data-[state=checked]:text-white"
                />
                <label
                  htmlFor="analytics"
                  className="text-sm font-medium leading-none text-gray-300 cursor-pointer"
                >
                  Analytics and Improvements
                </label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="personalization" 
                  checked={reasons.personalization}
                  onCheckedChange={() => handleReasonChange("personalization")}
                  className="bg-lucid-gray/30 border-lucid-gray/40 data-[state=checked]:bg-lucid-DEFAULT data-[state=checked]:text-white"
                />
                <label
                  htmlFor="personalization"
                  className="text-sm font-medium leading-none text-gray-300 cursor-pointer"
                >
                  Personalization
                </label>
              </div>
              
              <div className="flex items-center space-x-2 border-t border-lucid-gray/30 pt-2 mt-2">
                <Checkbox 
                  id="all" 
                  checked={reasons.all}
                  onCheckedChange={() => handleReasonChange("all")}
                  className="bg-lucid-gray/30 border-lucid-gray/40 data-[state=checked]:bg-lucid-DEFAULT data-[state=checked]:text-white"
                />
                <label
                  htmlFor="all"
                  className="text-sm font-medium leading-none text-gray-300 cursor-pointer"
                >
                  All Data Processing (where possible)
                </label>
              </div>
            </div>
          </div>
          
          <Button 
            type="submit" 
            className="w-full mt-6 bg-lucid-DEFAULT hover:bg-lucid-DEFAULT/80 text-white"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Submit Request"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default OptOutForm;
