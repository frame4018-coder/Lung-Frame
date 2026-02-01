import Link from 'next/link';

export function Footer() {
  const socialLinks = ['Facebook', 'Instagram', 'Twitter'];
  const footerLinks = ['เกี่ยวกับเรา', 'ติดต่อ', 'ข้อตกลงในการให้บริการ', 'นโยบายความเป็นส่วนตัว'];

  return (
    <footer className="bg-muted/50 border-t mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold text-primary">Lung-Frame</h3>
            <p className="text-sm text-muted-foreground mt-2">
              อาหารโปรดของคุณ ส่งเร็วทันใจ
            </p>
          </div>
          <div className="col-span-1">
            <h4 className="font-semibold mb-2">บริษัท</h4>
            <ul className="space-y-2">
              {footerLinks.map(link => (
                <li key={link}>
                  <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-1">
             <h4 className="font-semibold mb-2">ติดตามเรา</h4>
            <ul className="space-y-2">
              {socialLinks.map(link => (
                <li key={link}>
                  <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
           <div className="col-span-1">
            <h4 className="font-semibold mb-2">ดาวน์โหลดแอป</h4>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">เร็วๆ นี้บน iOS และ Android</p>
            </div>
          </div>
        </div>
        <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Lung-Frame. สงวนลิขสิทธิ์</p>
        </div>
      </div>
    </footer>
  );
}
