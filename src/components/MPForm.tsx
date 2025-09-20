import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const MPSchema = z.object({
  prefix: z.string().min(1, "กรุณาเลือกคำนำหน้า"),
  firstName: z.string().min(1, "กรุณากรอกชื่อ"),
  lastName: z.string().min(1, "กรุณากรอกนามสกุล"),
  photo: z.string().url("กรุณาใส่ URL รูปถ่าย 2 นิ้ว"),
  career: z.string().min(1, "กรุณากรอกประวัติการทำงาน"),
  achievements: z.string().min(1, "กรุณากรอกผลงาน"),
  minister: z.string().optional().or(z.literal("")),
  ministry: z.string().optional().or(z.literal("")),
  party: z.string().min(1, "กรุณาระบุพรรคการเมือง"),
});

export type MP = z.infer<typeof MPSchema>;

type Props = {
  onSubmit: (data: MP) => void;
  defaultValues?: MP;
  editIndex?: number | null;
  onCancelEdit?: () => void;
};

export default function MPForm({
  onSubmit,
  defaultValues,
  editIndex,
  onCancelEdit,
}: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<MP>({
    resolver: zodResolver(MPSchema),
    defaultValues: defaultValues || {
      prefix: "",
      firstName: "",
      lastName: "",
      photo: "",
      career: "",
      achievements: "",
      minister: "",
      ministry: "",
      party: "",
    },
  });

  const submitHandler = (data: MP) => {
    onSubmit(data);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(submitHandler)}
      className="space-y-4 p-4 bg-white rounded-xl shadow-md"
      noValidate
    >
      <h2 className="text-xl font-bold">
        {editIndex !== null ? "แก้ไขสมาชิก" : "เพิ่มสมาชิก"}
      </h2>

      <select {...register("prefix")} className="border p-2 w-full rounded">
        <option value="">-- คำนำหน้า --</option>
        <option value="นาย">นาย</option>
        <option value="นาง">นาง</option>
        <option value="นางสาว">นางสาว</option>
      </select>
      {errors.prefix && <p className="text-red-500 text-sm">{errors.prefix.message}</p>}

      <input {...register("firstName")} placeholder="ชื่อ" className="border p-2 w-full rounded" />
      {errors.firstName && <p className="text-red-500 text-sm">{errors.firstName.message}</p>}

      <input {...register("lastName")} placeholder="นามสกุล" className="border p-2 w-full rounded" />
      {errors.lastName && <p className="text-red-500 text-sm">{errors.lastName.message}</p>}

      <input {...register("photo")} placeholder="ลิงก์รูปถ่าย 2 นิ้ว (URL)" className="border p-2 w-full rounded" />
      {errors.photo && <p className="text-red-500 text-sm">{errors.photo.message}</p>}

      <textarea {...register("career")} placeholder="ประวัติการทำงาน" className="border p-2 w-full rounded" />
      {errors.career && <p className="text-red-500 text-sm">{errors.career.message}</p>}

      <textarea {...register("achievements")} placeholder="ผลงานที่ผ่านมา" className="border p-2 w-full rounded" />
      {errors.achievements && <p className="text-red-500 text-sm">{errors.achievements.message}</p>}

      <input {...register("minister")} placeholder="ตำแหน่งรัฐมนตรี (ถ้ามี)" className="border p-2 w-full rounded" />
      <input {...register("ministry")} placeholder="กระทรวง (ถ้ามี)" className="border p-2 w-full rounded" />

      <input {...register("party")} placeholder="สังกัดพรรคการเมือง" className="border p-2 w-full rounded" />
      {errors.party && <p className="text-red-500 text-sm">{errors.party.message}</p>}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {editIndex !== null ? "บันทึก" : "เพิ่ม"}
        </button>
        {editIndex !== null && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="bg-gray-400 text-white px-4 py-2 rounded"
          >
            ยกเลิก
          </button>
        )}
      </div>
    </form>
  );
}
