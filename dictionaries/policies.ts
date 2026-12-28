import type { Locale } from "./i18n";

export const seller = {
  name: "Deniz Gökbudak",
  address: "Değirmenönü Mah. 1739 Sok. No: 18, Daire: 7, Merkezefendi, Denizli, Türkiye",
  phone: "+90 553 666 23 53",
  email: "info@artexo.app",
};

export const policyPaths = ["sales", "delivery", "refunds"] as const;
export type Policy = (typeof policyPaths)[number];

type PolicyText = { title: string; sections: [string, string][] };

export const policies: Record<Locale, Record<Policy, PolicyText>> = {
  tr: {
    sales: {
      title: "Mesafeli satış sözleşmesi",
      sections: [
        ["Taraflar ve kapsam", "Bu sözleşme, aşağıda bilgileri yer alan hizmet sağlayıcı ile Artexo aboneliğini işletmesi adına satın alan müşteri arasındadır. Alıcı, siparişi verirken işletmeyi temsil etmeye yetkili olduğunu beyan eder. Artexo, randevu, hizmet, personel, çalışma saatleri ve rezervasyon bağlantısı yönetimi için web üzerinden sunulan bir yazılım hizmetidir."],
        ["Deneme ve ücret", "İşletmenizi kurduğunuzda 14 günlük ücretsiz deneme başlar. Kredi kartı gerekmez. Türkiye’deki işletmeler için aylık 990 TL, Türkiye dışındaki işletmeler için aylık 19,90 USD uygulanır. Bu tutarlara vergiler dahildir. Fiyat fatura ülkesine göre belirlenir. Ödemeden önce toplam tutarı ve para birimini kontrol edebilirsiniz."],
        ["Sipariş ve ödeme", "Ödeme ekranında sipariş bilgilerini ve bu koşulları inceleyip onayladıktan sonra PayTR üzerinden tek çekim ödeme yaparsınız. Abonelik, ödeme doğrulanınca etkinleşir. Her ödeme bir takvim ayı ekler. Aktif deneme veya abonelik varsa yeni süre mevcut bitiş tarihinden, süre dolmuşsa ödeme onayından başlar."],
        ["Yenileme ve sona erme", "Abonelik kendiliğinden yenilenmez. Devam etmek için yeni bir ödeme yapmanız gerekir. Süre sona erdiğinde mevcut kayıtları görüntüleyebilirsiniz. Yeni kayıt eklemek veya kayıtları değiştirmek için aboneliği yenileyebilirsiniz."],
        ["İşletme hesabı", "Hesap erişimini yetkili kişilerle sınırlayın. Müşteri bilgilerini işlemeye yetkili olduğunuzdan emin olun. Artexo, işletmenizin müşterilerine sunduğu hizmetlerin satışında taraf değildir."],
        ["Destek ve uyuşmazlık", "Sipariş, teslimat, iptal ve iade taleplerinizi aşağıdaki e-posta adresine iletebilirsiniz. Dijital teslimat ve iptal/iade koşulları bu sözleşmenin parçasıdır. Uygulanabilir mevzuatın tanıdığı emredici haklar ve yetkili başvuru yolları saklıdır."],
      ],
    },
    delivery: {
      title: "Dijital teslimat koşulları",
      sections: [
        ["Hizmeti nasıl alırım?", "Artexo aboneliği, işletmenizin mevcut hesabına tanımlanır. Fiziksel teslimat, kargo ücreti veya kurulum paketi yoktur. İnternet bağlantısı ve güncel bir tarayıcı yeterlidir."],
        ["Erişim ne zaman açılır?", "PayTR ödeme sonucunu doğruladığında abonelik etkinleşir. Ödemeyi deneme veya abonelik bitmeden yaparsanız kalan süre korunur. İlk ücretli dönem denemenin bitişini izler. Süresi dolmuş hesapta düzenleme erişimi yeniden açılır."],
        ["Teslimatı nasıl kontrol ederim?", "İşletme panelindeki Aboneliği yönet ekranında ödeme durumunu ve erişim bitiş tarihini kontrol edin. Ödeme beklemedeyse tekrar ödeme yapmadan önce durumu yenileyin."],
        ["Ödeme alındı ama erişim açılmadıysa", "Hesap e-postanızı, ödeme tarihini ve varsa işlem numarasını bize iletin. Kart numarası, güvenlik kodu veya şifre göndermeyin. Ödemeyi kontrol edip erişimi açarız. Hizmeti sağlayamazsak ödemenin tamamını iade ederiz."],
      ],
    },
    refunds: {
      title: "İptal ve iade koşulları",
      sections: [
        ["Deneme ve yenileme", "14 günlük ücretsiz deneme için ücret alınmaz. Devam etmek istemezseniz yeni ödeme yapmanız gerekmez. Otomatik tahsilat yoktur."],
        ["İlk ödeme", "İlk aylık ödemeniz doğrulandıktan sonraki 14 takvim günü içinde gerekçe göstermeden tam iade isteyebilirsiniz. Bu hak her işletme için bir kez geçerlidir."],
        ["Sonraki ödemeler", "Yenilemeyi durdurduğunuzda ödediğiniz dönem sonuna kadar erişiminiz devam eder. Sadece kullanmadığınız günler için orantılı iade yapılmaz. Mükerrer tahsilatın fazlasını veya sağlayamadığımız hizmetin bedelini tam olarak iade ederiz."],
        ["İade talebi", "Hesabınıza bağlı e-posta adresinden bize yazın. İşletme adınızı, ödeme tarihini ve varsa işlem numarasını ekleyin. Uygun talepler için ödemeyi aynı ödeme aracına iade ederiz. Tutarın hesabınıza yansıma süresi bankanıza bağlıdır."],
        ["Erişiminiz ve yasal haklarınız", "Tam iade edilen ödemenin sağladığı süre kaldırılır. Kalan deneme veya diğer ücretli dönemler korunur. Bu koşullar, uygulanabilir mevzuattan doğan cayma, iade ve diğer haklarınızı sınırlamaz."],
      ],
    },
  },
  en: {
    sales: {
      title: "Distance sales agreement",
      sections: [
        ["Parties and scope", "This agreement is between the provider listed below and the customer purchasing Artexo for business use. By placing the order, you confirm that you are authorised to act for your business. Artexo is a web service for managing appointments, services, staff, working hours and booking links."],
        ["Trial and pricing", "Your 14-day free trial starts when you set up your business. No card is required. The monthly price is TRY 990 for businesses in Türkiye and USD 19.90 for businesses elsewhere. Prices include taxes. Your billing country determines the price. You can review the total and currency before paying."],
        ["Order and payment", "Review your order and accept these terms before making a one-time card payment through PayTR. Your subscription is activated when payment is confirmed. Each payment adds one calendar month. If your trial or subscription is still active, the new month starts when it ends. Otherwise, it starts when payment is confirmed."],
        ["Renewal and expiry", "Your subscription does not renew automatically. To continue, make a new payment. Once access expires, you can view existing records. Renew your subscription to add or change records."],
        ["Business account", "Limit account access to authorised users. Make sure you have permission to process your customers’ information. Artexo is not a party to transactions between your business and your customers."],
        ["Support and disputes", "Email us at the address below for help with orders, delivery, cancellations and refunds. The digital delivery and cancellation and refund policies form part of this agreement. Your mandatory legal rights and available dispute resolution options remain in effect."],
      ],
    },
    delivery: {
      title: "Digital delivery policy",
      sections: [
        ["How do I receive the service?", "We add your Artexo subscription to your existing business account. There is no physical shipment, delivery fee or installation package. You need an internet connection and an up-to-date browser."],
        ["When does access start?", "We activate your subscription once PayTR confirms payment. Paying early preserves your remaining trial or subscription time. The first paid month follows the trial. If access has expired, we restore editing access to the same account."],
        ["How do I check delivery?", "Open Manage subscription in your business dashboard to check payment status and the access expiry date. If a payment is pending, refresh its status before attempting another payment."],
        ["Payment taken but access unavailable", "Email us with your account email address, payment date and transaction reference if available. Never share your card number, security code or password. We will verify the payment and restore access. If we cannot provide the service, we will refund the full payment."],
      ],
    },
    refunds: {
      title: "Cancellation and refund policy",
      sections: [
        ["Trial and renewal", "The 14-day trial is free. If you decide to stop, simply let your access expire. We do not charge you automatically."],
        ["First payment", "You can request a full refund within 14 calendar days of confirmation of your first monthly payment, without giving a reason. This offer applies once per business."],
        ["Later payments", "If you stop renewing, you keep access until the end of the paid period. We do not prorate refunds for unused days alone. We refund duplicate charges in full and refund the full price of any service we cannot deliver."],
        ["Request a refund", "Email us from the address linked to your account. Include your business name, payment date and transaction reference if available. We issue eligible refunds to the original payment method. Your bank determines when the credit appears."],
        ["Access and statutory rights", "A full refund removes the time purchased with that payment. Any remaining trial time or other paid periods are preserved. These terms do not limit any statutory rights to withdraw, obtain a refund or seek other remedies."],
      ],
    },
  },
};
