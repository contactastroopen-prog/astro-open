import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface PersonalInformationProps {
  values: {
    fullName: string;
    gender: string;
    mobile: string;
    email: string;
  };
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void;
}

export function PersonalInformation({
  values,
  onChange,
}: PersonalInformationProps) {
  return (
    <section className="mt-16 rounded-3xl border bg-white p-8 shadow-sm">

      <div className="mb-8">
        <h2 className="text-3xl font-bold">
          Personal Information
        </h2>

        <p className="mt-2 text-slate-600">
          Please provide your personal details.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">

        <div>
          <Label htmlFor="fullName">
            Full Name *
          </Label>

          <Input
            id="fullName"
            name="fullName"
            value={values.fullName}
            onChange={onChange}
            placeholder="Enter your full name"
          />
        </div>

        <div>
          <Label htmlFor="gender">
            Gender *
          </Label>

          <select
            id="gender"
            name="gender"
            value={values.gender}
            onChange={onChange}
            className="mt-2 h-10 w-full rounded-lg border border-input bg-background px-3"
          >
            <option value="">
              Select Gender
            </option>

            <option>Male</option>

            <option>Female</option>

            <option>Other</option>
          </select>
        </div>

        <div>
          <Label htmlFor="mobile">
            Mobile Number *
          </Label>

          <Input
            id="mobile"
            name="mobile"
            value={values.mobile}
            onChange={onChange}
            placeholder="9876543210"
          />
        </div>

        <div>
          <Label htmlFor="email">
            Email Address
          </Label>

          <Input
            id="email"
            name="email"
            value={values.email}
            onChange={onChange}
            placeholder="name@example.com"
          />
        </div>

      </div>

    </section>
  );
}
