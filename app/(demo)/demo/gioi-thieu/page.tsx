import type { Metadata } from "next";
import { Building2, Target, Compass, ShieldCheck, Users, Wrench, Award } from "lucide-react";
import {
  DEMO_BRAND,
  DEMO_EQUIPMENT_TABLE,
  DEMO_ORG_CHART,
} from "@/data/demo";
import {
  DemoTemplateABanner,
  DemoSectionHeading,
  DemoPartnersStrip,
} from "@/components/demo/DemoSharedBlocks";

export const metadata: Metadata = {
  title: "Giới thiệu & Hồ sơ năng lực (Demo)",
  description:
    "Trang mẫu giới thiệu hồ sơ năng lực, sơ đồ tổ chức và bảng công suất máy móc gia công CNC, Laser Fiber cho xưởng cơ khí.",
};

export default function DemoIntroPage() {
  return (
    <div className="bg-white">
      {/* Template A Banner */}
      <DemoTemplateABanner title="GIỚI THIỆU" current="Giới thiệu" />

      {/* Main Content Sheet */}
      <div className="container mx-auto max-w-6xl px-4 py-12 sm:py-16 space-y-14">
        {/* 1. Thư ngỏ & Thông tin pháp lý */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4 rounded-[3px] border border-slate-200 bg-white p-6 sm:p-8 shadow-[1px_1px_10px_rgba(0,0,0,0.08)]">
            <div className="border-l-4 border-[#ed3833] pl-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#ed3833]">
                KÍNH GỬI QUÝ ĐỐI TÁC & KHÁCH HÀNG
              </span>
              <h2 className="text-2xl font-bold uppercase text-[#003388] mt-0.5">
                THƯ NGỎ
              </h2>
            </div>

            <div className="space-y-3.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed text-justify">
              <p>
                Lời đầu tiên, <strong>{DEMO_BRAND.companyFullName}</strong> xin gửi lời chào trân
                trọng và lời cảm ơn sâu sắc tới Quý khách hàng, Quý đối tác đã tin tưởng đồng hành
                cùng chúng tôi trong suốt hơn {DEMO_BRAND.experienceYears} năm hình thành và phát
                triển.
              </p>
              <p>
                Thành lập từ năm {DEMO_BRAND.establishedYear}, chúng tôi kiên định theo đuổi mục tiêu
                trở thành nhà cung cấp gia công cơ khí chính xác CNC, cắt Laser Fiber và chế tạo
                kim loại tấm hàng đầu khu vực phía Nam. Chúng tôi không ngừng đầu tư máy móc CNC
                Nhật Bản thế hệ mới, hoàn thiện quy trình kiểm soát chất lượng{" "}
                <strong>{DEMO_BRAND.isoCert}</strong> nhằm mang đến những sản phẩm có độ chính xác
                vượt trội và chi phí tối ưu.
              </p>
              <p>
                Với phương châm <em>&ldquo;{DEMO_BRAND.tagline}&rdquo;</em>, tập thể kỹ sư và kỹ
                thuật viên luôn sẵn sàng tiếp nhận những bài toán kỹ thuật khắt khe nhất từ Quý doanh
                nghiệp.
              </p>
            </div>
          </div>

          {/* Legal Profile Card */}
          <div className="lg:col-span-5 rounded-[3px] border border-slate-200 bg-[#f5f5f5] overflow-hidden shadow-[1px_1px_10px_rgba(0,0,0,0.08)]">
            <div className="bg-[#003388] px-5 py-3.5 text-white flex items-center gap-2">
              <Building2 className="h-5 w-5 text-[#ed3833]" />
              <h2 className="text-base font-bold uppercase tracking-wide">
                THÔNG TIN PHÁP LÝ
              </h2>
            </div>
            <div className="p-5 sm:p-6">
              <dl className="divide-y divide-slate-200 text-sm">
                <div className="py-2.5">
                  <dt className="text-xs font-bold uppercase text-slate-500">Tên doanh nghiệp</dt>
                  <dd className="font-bold text-[#003388] mt-0.5">{DEMO_BRAND.companyFullName}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs font-bold uppercase text-slate-500">Mã số thuế</dt>
                  <dd className="font-mono font-bold text-slate-800 mt-0.5">{DEMO_BRAND.mst}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs font-bold uppercase text-slate-500">Trụ sở giao dịch</dt>
                  <dd className="text-slate-700 mt-0.5">{DEMO_BRAND.hqAddress}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs font-bold uppercase text-slate-500">Nhà máy sản xuất</dt>
                  <dd className="text-slate-700 mt-0.5">{DEMO_BRAND.factoryAddress}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs font-bold uppercase text-slate-500">Lĩnh vực chính</dt>
                  <dd className="text-slate-700 mt-0.5">
                    Gia công Phay/Tiện CNC chính xác, Cắt Laser Fiber 6kW, Chấn dập & Hàn kết cấu
                    kim loại tấm công nghiệp.
                  </dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs font-bold uppercase text-slate-500">Hotline / Email</dt>
                  <dd className="text-slate-700 mt-0.5">
                    <span className="font-bold text-[#ed3833]">{DEMO_BRAND.hotlineDisplay}</span> •{" "}
                    {DEMO_BRAND.email}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* 2. Sơ đồ tổ chức bộ máy */}
        <section className="rounded-[3px] border border-slate-200 bg-[#f1f5fb] p-6 sm:p-10">
          <DemoSectionHeading
            title="SƠ ĐỒ TỔ CHỨC BỘ MÁY"
            subtitle="Cơ cấu vận hành tinh gọn giúp xử lý báo giá nhanh và kiểm soát chất lượng khép kín."
          />

          <div className="max-w-5xl mx-auto">
            {/* Top Director Node */}
            <div className="flex flex-col items-center">
              <div className="w-full max-w-sm rounded-[3px] bg-[#003388] px-6 py-4 text-center text-white shadow-md border-b-4 border-[#ed3833]">
                <div className="text-sm sm:text-base font-bold uppercase tracking-wide">
                  {DEMO_ORG_CHART.director.title}
                </div>
                <div className="text-xs text-sky-200 mt-1">
                  {DEMO_ORG_CHART.director.subtitle}
                </div>
              </div>
              <div className="h-8 w-[2px] bg-[#003388]/40" />
              <div className="hidden lg:block h-[2px] w-[76%] bg-[#003388]/40" />
            </div>

            {/* 4 Department Branches */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 lg:mt-0">
              {DEMO_ORG_CHART.departments.map((dept, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <div className="hidden lg:block h-6 w-[2px] bg-[#003388]/40" />
                  <div className="w-full h-full rounded-[3px] border border-slate-200 bg-white p-4 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="rounded-[2px] bg-[#0b668f] px-3 py-2 text-center text-xs font-bold uppercase text-white">
                        {dept.name}
                      </div>
                      <div className="mt-2.5 text-center text-xs font-bold text-[#ed3833]">
                        {dept.lead}
                      </div>
                    </div>
                    <ul className="mt-3 pt-2.5 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                      {dept.teams.map((t, tIdx) => (
                        <li key={tIdx} className="flex items-start gap-1.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#003388]" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Nhân lực & Bảng năng lực máy móc thiết bị */}
        <section className="space-y-6">
          <DemoSectionHeading
            title="NHÂN LỰC & NĂNG LỰC MÁY MÓC THIẾT BỊ"
            subtitle="Đội ngũ kỹ sư lành nghề kết hợp dàn thiết bị CNC đồng bộ đáp ứng đơn hàng kỹ thuật cao."
          />

          {/* Summary Stat Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-center gap-4 rounded-[3px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#003388] text-white">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xl font-bold text-[#003388]">{DEMO_BRAND.staffCount}</div>
                <div className="text-xs text-slate-600">Đội ngũ kỹ sư CAD/CAM & Thợ vận hành bậc cao</div>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-[3px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#ed3833] text-white">
                <Wrench className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xl font-bold text-[#ed3833]">35+ Máy CNC & Laser</div>
                <div className="text-xs text-slate-600">Nhập khẩu trực tiếp từ Nhật Bản & Đức</div>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-[3px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0b668f] text-white">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xl font-bold text-[#0b668f]">{DEMO_BRAND.isoCert}</div>
                <div className="text-xs text-slate-600">Đo kiểm 3D CMM chuẩn dung sai ±0.005mm</div>
              </div>
            </div>
          </div>

          {/* Responsive Equipment Capacity Table */}
          <div className="overflow-x-auto rounded-[3px] border border-slate-200 shadow-[1px_1px_10px_rgba(0,0,0,0.06)]">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-[#003388] text-white text-xs uppercase tracking-wide">
                <tr>
                  <th className="py-3.5 px-4 text-center w-14">STT</th>
                  <th className="py-3.5 px-4">Loại máy / Thiết bị</th>
                  <th className="py-3.5 px-4">Hãng & Xuất xứ</th>
                  <th className="py-3.5 px-4">Thông số / Dung sai</th>
                  <th className="py-3.5 px-4 text-center">Số lượng</th>
                  <th className="py-3.5 px-4 text-center">Tình trạng</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {DEMO_EQUIPMENT_TABLE.map((row) => (
                  <tr key={row.stt} className="hover:bg-[#f1f5fb]/60 transition-colors">
                    <td className="py-3 px-4 text-center font-mono font-bold text-slate-500">
                      {row.stt}
                    </td>
                    <td className="py-3 px-4 font-bold text-[#003388]">{row.machineType}</td>
                    <td className="py-3 px-4 text-slate-700">{row.brandOrigin}</td>
                    <td className="py-3 px-4 text-slate-600 text-xs sm:text-sm">{row.specs}</td>
                    <td className="py-3 px-4 text-center font-bold text-slate-900 whitespace-nowrap">
                      {row.quantity}
                    </td>
                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <span className="inline-block rounded-[2px] bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. Tầm nhìn - Sứ mệnh - Giá trị cốt lõi */}
        <section>
          <DemoSectionHeading title="TẦM NHÌN – SỨ MỆNH – GIÁ TRỊ CỐT LÕI" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-[3px] border border-slate-200 bg-white p-6 shadow-[1px_1px_10px_rgba(0,0,0,0.08)] border-t-4 border-t-[#003388] space-y-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f1f5fb] text-[#003388]">
                  <Compass className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold uppercase text-[#003388]">TẦM NHÌN</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed text-justify">
                Trở thành đối tác gia công cơ khí phụ trợ tin cậy hàng đầu tại Việt Nam, tham gia
                sâu vào chuỗi cung ứng linh kiện cho các tập đoàn sản xuất FDI và xuất khẩu sang thị
                trường Nhật Bản, EU.
              </p>
            </div>

            <div className="rounded-[3px] border border-slate-200 bg-white p-6 shadow-[1px_1px_10px_rgba(0,0,0,0.08)] border-t-4 border-t-[#ed3833] space-y-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-[#ed3833]">
                  <Target className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold uppercase text-[#ed3833]">SỨ MỆNH</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed text-justify">
                Cung cấp giải pháp gia công cơ khí chính xác với chi phí hợp lý, giúp doanh nghiệp
                sản xuất nội địa hóa linh kiện nhanh chóng, giảm phụ thuộc nhập khẩu và tối ưu hiệu
                suất vận hành dây chuyền.
              </p>
            </div>

            <div className="rounded-[3px] border border-slate-200 bg-white p-6 shadow-[1px_1px_10px_rgba(0,0,0,0.08)] border-t-4 border-t-[#0b668f] space-y-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f1f5fb] text-[#0b668f]">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold uppercase text-[#0b668f]">GIÁ TRỊ CỐT LÕI</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed text-justify">
                <strong>Chính xác</strong> trong từng thông số kỹ thuật • <strong>Minh bạch</strong>{" "}
                trong nguồn gốc vật tư CO/CQ • <strong>Đúng hẹn</strong> trong mọi cam kết tiến độ •{" "}
                <strong>Đồng hành</strong> hỗ trợ kỹ thuật dài lâu.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Bottom Partner Strip */}
      <DemoPartnersStrip />
    </div>
  );
}
