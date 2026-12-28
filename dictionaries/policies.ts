import type { Locale } from "./i18n";

export const seller = {
  name: "Deniz Gökbudak",
  address: "Değirmenönü Mah. 1739 Sok. No: 18, Daire: 7, Merkezefendi, Denizli, Türkiye",
  phone: "+90 553 666 23 53",
  email: "info@artexo.app",
};

export const policyPaths = ["sales", "delivery", "refunds", "privacy", "about"] as const;
export type Policy = (typeof policyPaths)[number];

type PolicyText = { title: string; sections: [string, string][] };

export const policies: Record<Locale, Record<Policy, PolicyText>> = {
  tr: {
    about: {
      title: "Artexo hakkında",
      sections: [
        ["Kimler için?", "Artexo, randevuyla çalışan işletmeler için Deniz Gökbudak tarafından sunulan bir web yazılımıdır. Kuaförler, güzellik salonları ve diğer hizmet işletmeleri çalışma saatlerini, hizmet sürelerini ve personel takvimlerini tek panelden yönetebilir."],
        ["Nasıl çalışır?", "İşletme sahibi hizmetleri ve çalışanları ekler, rezervasyon bağlantısını müşterileriyle paylaşır. Müşteriler uygun saatleri görüp randevu alabilir. Kurulumla başlayan 14 günlük deneme ücretsizdir."],
      ],
    },
    privacy: {
      title: "Gizlilik politikası ve aydınlatma metni",
      sections: [
        ["Veri sorumlusu", "Artexo’nun hesap, ödeme ve destek işlemlerinde veri sorumlusu aşağıda iletişim bilgileri yer alan Deniz Gökbudak’tır. İşletmeler kendi müşterilerinin randevu verilerinin kullanım amaçlarını belirler. Artexo bu kayıtları işletmenin talimatları doğrultusunda işler."],
        ["Hangi verileri neden işliyoruz?", "Kayıt, giriş, ödeme, destek ve randevu ekranlarından elektronik olarak bilgi alırız. Hesap ve işletme bilgilerini, iletişim bilgilerini ve randevu kayıtlarını hizmeti sağlamak için işleriz. Fatura bilgilerini ve ödeme durumunu sözleşmenin yürütülmesi ve yasal yükümlülükler için kullanırız. Güvenlik kayıtlarını dolandırıcılığı ve kötüye kullanımı önleme yönündeki meşru menfaatimiz kapsamında işleriz."],
        ["Hizmet sağlayıcıları", "Uygulamayı çalıştırmak için Vercel, hesap ve veri saklama için Supabase, doğrulama ve bildirimler için Cloudflare ve Resend, ödeme için PayTR kullanılır. Kart bilgileri PayTR formuna girilir. Artexo kart numarasını ve güvenlik kodunu saklamaz. Altyapı sağlayıcılarının sunucuları yurt dışında olabilir. Aktarımlarda uygulanabilir veri koruma kurallarına uyulması gerekir."],
        ["Saklama ve hesap kapanışı", "Hizmet devam ederken hesap ve işletme kayıtlarını saklarız. Denemenin veya ücretli dönemin sona ermesi hesabı kapatmaz. Hesap kapatma talebinizi doğruladıktan sonra silme sürecini başlatırız. Yasal saklama yükümlülükleri veya uyuşmazlıklar nedeniyle tutulması gereken kayıtlar yalnız gerekli süre boyunca saklanır."],
        ["Haklarınız ve başvuru", "Verilerinizin işlenip işlenmediğini, kullanım amaçlarını ve aktarıldığı tarafları öğrenebilir, düzeltme, silme ve uygulanabilir diğer haklarınızı talep edebilirsiniz. Başvurunuzu kayıtlı e-posta adresinizden veya yazılı olarak aşağıdaki adrese iletin. Başvuruları en geç 30 gün içinde yanıtlarız. Randevu verileri için ilgili işletmeyle de iletişime geçebilirsiniz."],
      ],
    },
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
    about: {
      title: "About Artexo",
      sections: [
        ["Who is it for?", "Artexo is web software provided by Deniz Gökbudak for appointment-based businesses. Hairdressers, beauty salons and other service businesses can manage opening hours, service durations and staff calendars from one dashboard."],
        ["How it works", "The owner adds services and staff and shares a booking link with customers. Customers can check availability and book appointments. The free 14-day trial starts when the business is set up."],
      ],
    },
    privacy: {
      title: "Privacy policy and data protection notice",
      sections: [
        ["Data controller", "Deniz Gökbudak, whose contact details appear below, is the controller for Artexo account, payment and support data. Businesses decide how to use the appointment data of their customers. Artexo processes these records on their instructions."],
        ["What we collect and why", "We collect data electronically through registration, sign-in, payment, support and booking forms. We process account, business and contact details and booking information to provide the service. Billing details and payment status are used to perform the contract and meet legal obligations. We use security records for our legitimate interest in preventing fraud and abuse."],
        ["Service providers", "We use Vercel for hosting, Supabase for accounts and storage, Cloudflare and Resend for verification and notifications, and PayTR for payments. Card details are entered in PayTR’s form. Artexo does not store card numbers or security codes. Infrastructure providers may process data outside Türkiye. International transfers are subject to applicable data protection rules."],
        ["Retention and account closure", "We keep account and business records while the service continues. Trial or subscription expiry does not close the account. We start the deletion process after verifying your request to close the account. We retain records needed for legal obligations or disputes only for as long as necessary."],
        ["Your rights and requests", "You may ask whether we process your data, why we use it and who receives it. You may request correction, deletion and other applicable rights. Contact us from your registered email address or write to the address below. We respond within 30 days. For booking data you may also contact the relevant business."],
      ],
    },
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
