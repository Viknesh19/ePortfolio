// Content for the Systems (API + DB), Code Lab, and Mobile Deck sections.

export type CodeSample = {
  id: string
  label: string
  lang: 'python' | 'ts' | 'sql' | 'dart'
  file: string
  code: string
}

export const codeSamples: CodeSample[] = [
  {
    id: 'python',
    label: 'Python · OCR',
    lang: 'python',
    file: 'invoice_ocr.py',
    code: `# extract structured fields from scanned invoices
import cv2, pytesseract
from parsers import parse_invoice, score

def extract(path: str) -> dict:
    img = cv2.imread(path)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    gray = cv2.adaptiveThreshold(
        gray, 255,
        cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
        cv2.THRESH_BINARY, 31, 11,
    )
    text = pytesseract.image_to_string(gray)
    fields = parse_invoice(text)
    fields["confidence"] = score(fields)
    return fields`,
  },
  {
    id: 'ts',
    label: 'TypeScript · API',
    lang: 'ts',
    file: 'api/client.ts',
    code: `// typed REST client with JWT auto-refresh
export async function api<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const res = await fetch(BASE + path, {
    ...init,
    headers: { ...auth(), "Content-Type": "application/json" },
  })
  if (res.status === 401) {
    await refreshToken()
    return api<T>(path, init)
  }
  if (!res.ok) throw new ApiError(res.status)
  return res.json() as Promise<T>
}`,
  },
  {
    id: 'sql',
    label: 'SQL · Analytics',
    lang: 'sql',
    file: 'top_customers.sql',
    code: `-- top customers by invoice total, last 90 days
SELECT c.name,
       COUNT(i.id)            AS invoices,
       ROUND(SUM(i.total), 2) AS revenue
FROM customers c
JOIN invoices i ON i.customer_id = c.id
WHERE i.issued_at >= NOW() - INTERVAL 90 DAY
GROUP BY c.id
ORDER BY revenue DESC
LIMIT 5;`,
  },
  {
    id: 'dart',
    label: 'Dart · Flutter',
    lang: 'dart',
    file: 'cartip/service_reminder.dart',
    code: `// CarTip — get service reminders through Firebase
Future<void> enableReminders(String userId) async {
  final fcm = FirebaseMessaging.instance;
  await fcm.requestPermission();

  final token = await fcm.getToken();
  if (token == null) return;
  await supabase.from('devices').upsert({
    'user_id': userId,
    'fcm_token': token,
  });

  FirebaseMessaging.onMessage.listen((message) {
    showReminder(message.notification?.title ?? 'Service due');
  });
}`,
  },
]

export type Endpoint = {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE'
  path: string
  status: number
  ms: number
  auth?: boolean
}

export const endpoints: Endpoint[] = [
  { method: 'POST', path: '/api/auth/login', status: 200, ms: 62 },
  { method: 'GET', path: '/api/invoices', status: 200, ms: 38, auth: true },
  { method: 'POST', path: '/api/invoices/extract', status: 201, ms: 940, auth: true },
  { method: 'GET', path: '/api/vehicles/:id', status: 200, ms: 24, auth: true },
  { method: 'POST', path: '/api/chat', status: 200, ms: 310, auth: true },
]

// Fictional companies and figures.
export const sqlResultRows = [
  { name: 'Aurora Motors', invoices: 42, revenue: 18240.5 },
  { name: 'Voltara Electric', invoices: 35, revenue: 15882 },
  { name: 'Northwind Retail', invoices: 28, revenue: 11410.75 },
  { name: 'Acme Logistics', invoices: 19, revenue: 8904.2 },
  { name: 'Nusa Clinic', invoices: 12, revenue: 5230 },
]

export const dbNodes = [
  { name: 'MySQL', role: 'Relational core', detail: 'Schemas, joins, reporting queries' },
  { name: 'SQLite', role: 'Embedded', detail: 'Local-first mobile & desktop storage' },
  { name: 'Supabase', role: 'Cloud Postgres', detail: 'Flutter app data, with Firebase for auth & push' },
  { name: 'SQL Server', role: 'Enterprise', detail: 'C#/.NET line-of-business systems' },
]

export const bootLines = [
  'VK//OS v3.0.0, initializing',
  'mounting /dev/webgl ............ ok',
  'loading shaders ................ ok',
  'hydrating particle field ....... ok',
  'linking REST endpoints ......... ok',
  'calibrating camera rig ......... ok',
  'identity: VIKNESHWARAN MURUGAIAN',
  'status: AVAILABLE FOR HIRE',
]
