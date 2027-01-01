# BỘ BÀI TẬP ÔN LUYỆN GIẢI TÍCH 1 (260 CÂU THUẦN KỸ NĂNG — DỄ LẤY ĐIỂM)

> **Nguyên tắc chọn lọc:**
> - **Giữ lại 100% các dạng rập khuôn, có quy trình giải cố định, luyện số lượng lớn là làm nhanh và ăn chắc điểm:** Tìm TXĐ/MGT, tính $\lim$, xét liên tục/gián đoạn/khả vi tại điểm, đạo hàm cấp cao (Leibniz/tách phân thức), khai triển Maclaurin, đạo hàm hàm ẩn & tiếp tuyến, cực trị 1 biến & 2 biến, tích phân bất định/xác định/suy rộng, tiệm cận, ứng dụng tích phân (diện tích, thể tích, độ dài), tổng tích phân, vi phân toàn phần & tính gần đúng.
> - **Đã loại bỏ toàn bộ câu "gimmick" / đòi hỏi tư duy chứng minh trừu tượng:** Định lý Rolle/Lagrange/Cauchy chứng minh tồn tại nghiệm, bất đẳng thức hàm trừu tượng, không gian metric $C_{[a,b]}$, dãy truy hồi, tích phân kép đối xứng đánh lừa, tham số $c$ biện luận nhiều trường hợp, và các bài đạo hàm riêng cấp 2 hỗn hợp phân nhánh tại $(0,0)$.

---

## CHUYÊN ĐỀ 1. TẬP XÁC ĐỊNH, MIỀN GIÁ TRỊ & HÀM NGƯỢC (20 câu)

**Quy trình nhanh:**
- $\ln(u)$ cần $u > 0$; $\sqrt[2k]{u}$ cần $u \ge 0$; $\arcsin(u), \arccos(u)$ cần $-1 \le u \le 1$.
- Miền giá trị chuẩn: $\arcsin u \in [-\frac{\pi}{2}, \frac{\pi}{2}]$, $\arccos u \in [0, \pi]$, $\arctan u \in (-\frac{\pi}{2}, \frac{\pi}{2})$, $\operatorname{arccot} u \in (0, \pi)$.

### 1A. Tập xác định hàm 1 biến
**Câu 1.** Tìm tập xác định của hàm số $y = \arcsin\sqrt{x-1}$.  
**Câu 2.** Tìm tập xác định của hàm số $y = \arccos\sqrt{x+1}$.  
**Câu 3.** Tìm tập xác định của hàm số $y = \ln(1 - 2^{3x+1})$.  
**Câu 4.** Tìm tập xác định của hàm số $y = \ln(1 - 3^{4x+1})$.  
**Câu 5.** Tìm tập xác định của hàm số $y = \arcsin\dfrac{1+x}{1-x}$.  
**Câu 6.** Tìm tập xác định của hàm số $y = \ln(2\arcsin x - 1)$.  
**Câu 7.** Tìm tập xác định của hàm số $y = \sqrt{-x^2+6x-5} + \arccos(3-2x)$.  
**Câu 8.** Cho $f(x) = \arctan x + \arcsin x$. Tìm tập xác định và tập giá trị của $f(x)$.

### 1B. Tập xác định hàm 2 biến
**Câu 9.** Tìm tập xác định của $f(x,y) = \dfrac{\ln(2-x^2-y^2)}{\sqrt{x^2+y^2-1}}$.  
**Câu 10.** Tìm tập xác định của $f(x,y) = \dfrac{\ln(x^2+y^2-1)}{\sqrt{2-x^2-y^2}}$.  
**Câu 11.** Tìm tập xác định của $z = \sqrt{(x^2+y^2-1)(4-x^2-y^2)}$.  
**Câu 12.** Tìm tập xác định của $z = \arcsin\dfrac{y-1}{x}$.

### 1C. Miền giá trị & Hàm ngược cơ bản
**Câu 13.** Tìm miền giá trị của hàm số $y = \arctan\sqrt{3x^2+1}$.  
**Câu 14.** Tìm miền giá trị của hàm số $y = \arctan\sqrt{1-x^2}$.  
**Câu 15.** Tìm miền giá trị của hàm số $y = \operatorname{arccot}\sqrt{1-x^2}$.  
**Câu 16.** Tìm miền giá trị của hàm số $y = \dfrac{2\pi}{\operatorname{arccot} x}$.  
**Câu 17.** Tìm miền giá trị của hàm số $y = \ln(\sqrt{1-x^2})$.  
**Câu 18.** Tìm miền giá trị của hàm số $y = \sin\left(\dfrac{1}{x}\right)$.  
**Câu 19.** Tìm hàm ngược của hàm số $y = \dfrac{2x+1}{x-1}$ ($x \neq 1$).  
**Câu 20.** Tìm hàm ngược của hàm số $y = \dfrac{1-x}{1+x}$ ($x \neq -1$).

---

## CHUYÊN ĐỀ 2. TÌM GIỚI HẠN HÀM 1 BIẾN (35 câu)

**Quy trình nhanh:**
- **VCB tương đương ($u \to 0$):** $\sin u \sim \tan u \sim \arcsin u \sim \arctan u \sim \ln(1+u) \sim e^u - 1 \sim u$; $1-\cos u \sim \frac{u^2}{2}$; $a^u - 1 \sim u\ln a$; $(1+u)^\alpha - 1 \sim \alpha u$.
- **Khai triển Maclaurin khi tử/mẫu bị triệt tiêu:** $\sin u = u - \frac{u^3}{6} + o(u^3)$; $\tan u = u + \frac{u^3}{3} + o(u^3)$; $\cos u = 1 - \frac{u^2}{2} + \frac{u^4}{24} + o(u^4)$; $e^u = 1 + u + \frac{u^2}{2} + \frac{u^3}{6} + o(u^3)$; $\ln(1+u) = u - \frac{u^2}{2} + \frac{u^3}{3} + o(u^3)$.
- **Dạng mũ $1^\infty$ hoặc $0^0$:** Viết $f(x)^{g(x)} = e^{g(x)\ln f(x)}$, với $1^\infty$ dùng $\ln f(x) \sim f(x)-1$.

### 2A. Dạng $0/0$ dùng VCB tương đương trực tiếp
**Câu 21.** $\lim_{x\to 0}\dfrac{\ln(1+2x)}{\sin 2x}$  
**Câu 22.** $\lim_{x\to 0}\dfrac{\arcsin(2x)+x^2}{\arctan x}$  
**Câu 23.** $\lim_{x\to 0}\dfrac{\sin(x^2)}{x(e^{2x}-1)}$  
**Câu 24.** $\lim_{x\to 0}\dfrac{\tan(x^2)}{x(e^{2x}-1)}$  
**Câu 25.** $\lim_{x\to 0}\dfrac{e^{2x}-1}{\ln(1+4x)}$  
**Câu 26.** $\lim_{x\to 0}\dfrac{\arctan(4x)}{3^x-2^x}$  
**Câu 27.** $\lim_{x\to 0}\dfrac{\ln(1+\sin x)}{e^{\tan x}-1}$  
**Câu 28.** $\lim_{x\to 0}\dfrac{(e^x-1)\ln(1+x^2)}{2x(1-\cos x)}$  
**Câu 29.** $\lim_{x\to 0}\dfrac{\sqrt{1+\tan^2 x}-1}{x\sin x}$  
**Câu 30.** $\lim_{x\to 0}\dfrac{\arctan(2x)+x-\sin x}{\ln(1+2\sin x)}$  
**Câu 31.** $\lim_{x\to 0}\dfrac{\ln(1+x)}{\tan\frac{\pi x}{2}}$  
**Câu 32.** $\lim_{x\to 0}\dfrac{x^2\ln(1+4x)}{\sqrt[3]{8x^9 - 27\tan(x^{12})}}$

### 2B. Dạng $0/0$ khử triệt tiêu (Maclaurin hoặc L'Hôpital)
**Câu 33.** $\lim_{x\to 0}\dfrac{2x-\sin(2x)}{x^3}$  
**Câu 34.** $\lim_{x\to 0}\dfrac{x-\tan x}{x^3}$  
**Câu 35.** $\lim_{x\to 0}\dfrac{e^x\sin x - x(1+x)}{x^3}$  
**Câu 36.** $\lim_{x\to 1}\left(\dfrac{1}{\ln x}-\dfrac{1}{x-1}\right)$  
**Câu 37.** $\lim_{x\to 1}\dfrac{x^{2024}-3x+2}{x^{2025}-2x+1}$  
**Câu 38.** $\lim_{x\to 1}\dfrac{x^{\sqrt{2}}-1}{x^5-1}$  
**Câu 39.** $\lim_{x\to 5}\dfrac{x^5-5^x}{x-5}$  
**Câu 40.** $\lim_{x\to 2}\dfrac{2^x-x^2}{\sin(\pi x)+\cos\left(\frac{\pi}{4}x\right)}$  
**Câu 41.** $\lim_{x\to \pi/2}\dfrac{e^{x\cos x}-1}{\sin 2x}$  
**Câu 42.** $\lim_{x\to 0}\dfrac{\sqrt{\cos x}-\sqrt[3]{\cos x}}{\sin^2 x}$

### 2C. Dạng mũ $1^\infty$ và $0^0$
**Câu 43.** $\lim_{x\to 0}(1+\sin(2x))^{\cot x}$  
**Câu 44.** $\lim_{x\to 0}(\sin x + \cos x)^{\frac{1}{\tan x}}$  
**Câu 45.** $\lim_{x\to \pm\infty}\left(\dfrac{x+1}{x+3}\right)^{3x}$  
**Câu 46.** $\lim_{x\to +\infty}(x^2+3^x)^{\tan\frac{3}{x}}$  
**Câu 47.** $\lim_{x\to 0^+}(\cot x)^{2x}$  
**Câu 48.** $\lim_{x\to 0^+}(1-\cos 2x)^x$  
**Câu 49.** $\lim_{x\to 0^+}(\arcsin x)^{1-\sqrt{1+x}}$  
**Câu 50.** $\lim_{x\to 0^+}(\cos\sqrt{x})^{\frac{1}{x}}$

### 2D. Dạng $\infty/\infty$, $\infty - \infty$ và vô cùng
**Câu 51.** $\lim_{x\to +\infty} x^2[\ln(x^2+5)-2\ln x]$  
**Câu 52.** $\lim_{x\to +\infty}\dfrac{\ln(x-2)}{x}$  
**Câu 53.** $\lim_{x\to \infty}\tan\left(\dfrac{2\pi x}{1+6x}\right)$  
**Câu 54.** $\lim_{x\to +\infty}(\cos\sqrt{x+2}-\cos\sqrt{x})$  
**Câu 55.** $\lim_{x\to +\infty}(x+2^x)^{1/x}$

---

## CHUYÊN ĐỀ 3. SO SÁNH VCB, LIÊN TỤC, GIÁN ĐOẠN & KHẢ VI TẠI ĐIỂM (20 câu)

**Quy trình nhanh:**
- **So sánh VCB:** Tính $L = \lim_{x\to 0}\frac{\alpha(x)}{\beta(x)}$. $L=0 \Rightarrow \alpha$ bậc cao hơn $\beta$; $L=\infty \Rightarrow \alpha$ bậc thấp hơn; $L=k\neq 0 \Rightarrow$ cùng bậc ($k=1$: tương đương).
- **Gián đoạn tại $x_0$:** Tính $f(x_0^-)$ và $f(x_0^+)$. Cả hai hữu hạn và bằng nhau ($\neq f(x_0)$ hoặc $f(x_0)$ KXD) $\Rightarrow$ loại I bỏ được; hữu hạn nhưng khác nhau $\Rightarrow$ loại I không bỏ được; có ít nhất một bên $= \pm\infty$ hoặc không tồn tại $\Rightarrow$ loại II.
- **Khả vi tại $x_0$ hàm phân nhánh:** Luôn kiểm tra liên tục tại $x_0$ trước, rồi tính giới hạn $f'_+(x_0) = \lim_{x\to x_0^+}\frac{f(x)-f(x_0)}{x-x_0}$ và $f'_-(x_0) = \lim_{x\to x_0^-}\frac{f(x)-f(x_0)}{x-x_0}$.

### 3A. So sánh hai VCB khi $x \to 0$
**Câu 56.** So sánh hai VCB: $\alpha(x) = 4x^2 - \ln(1+4x^2)$ và $\beta(x) = 1-\cos(x^2)$.  
**Câu 57.** So sánh hai VCB: $\alpha(x) = \ln(1+x)-x$ và $\beta(x) = (1-\cos x)\arctan x$.  
**Câu 58.** So sánh hai VCB: $\alpha(x) = 1-\cos x + \arctan 2x$ và $\beta(x) = \cos x \arcsin 2x$.  
**Câu 59.** So sánh hai VCB: $\alpha(x) = \arcsin 2x$ và $\beta(x) = \ln(1+\tan 2x)$.

### 3B. Tìm tham số để hàm liên tục hoặc khả vi tại điểm
**Câu 60.** Tìm $a \in \mathbb{R}$ để hàm số $f(x) = \begin{cases}\dfrac{1-\cos(2x)}{x^2+2x^4}, & x\neq 0 \\ 2a+1, & x=0\end{cases}$ liên tục tại $x=0$.  
**Câu 61.** Tìm $a \in \mathbb{R}$ để hàm số $f(x) = \begin{cases}\dfrac{1-\cos x}{\ln(1+2x^2)}, & x\neq 0 \\ a, & x=0\end{cases}$ liên tục tại $x=0$.  
**Câu 62.** Tìm $a \in \mathbb{R}$ để hàm số $f(x) = \begin{cases}\dfrac{x^2\sin x}{e^{x^3}-1}, & x<0 \\ a+x, & x\ge 0\end{cases}$ liên tục tại $x=0$.  
**Câu 63.** Tìm $a, b$ để hàm số $f(x) = \begin{cases}x\arctan\dfrac{1}{x}, & x<0 \\ x^2+a\sin x+b, & x\ge 0\end{cases}$ khả vi trên $\mathbb{R}$.  
**Câu 64.** Tìm $a$ để hàm số $g(x) = \begin{cases}ax^2+bx+1, & x\ge 0 \\ a\cos x+b\sin x, & x<0\end{cases}$ liên tục tại $x=0$.

### 3C. Tìm và phân loại điểm gián đoạn
**Câu 65.** Tìm và phân loại các điểm gián đoạn của $f(x) = \dfrac{\arcsin x}{\sin x}$.  
**Câu 66.** Điểm $x=1$ và $x=0$ là điểm gián đoạn loại gì của $f(x) = \dfrac{1}{1-3^{\frac{1}{x-1}}}$?  
**Câu 67.** Điểm $x=\pi$ là điểm gián đoạn loại gì của $f(x) = \dfrac{17}{1-11^{\tan x}}$?  
**Câu 68.** Điểm $x=2$ là điểm gián đoạn loại gì của $f(x) = \dfrac{\sin(2x-4)}{x-2}$?  
**Câu 69.** Tìm và phân loại điểm gián đoạn của $y = \dfrac{1}{e^{1/x}-1}$.  
**Câu 70.** Tìm và phân loại điểm gián đoạn của $f(x) = \dfrac{1}{\tan x}$.

### 3D. Đạo hàm một phía & khả vi tại điểm chia nhánh
**Câu 71.** Tính $f'_+(0)$ và $f'_-(0)$ của $f(x) = \begin{cases}x^2\sin x, & x>0 \\ 1-\cos x, & x\le 0.\end{cases}$  
**Câu 72.** Hàm số $f(x) = \begin{cases}x^2, & x\ge 1 \\ 2x, & x<1\end{cases}$ có khả vi tại $x=1$ không? Tại sao?  
**Câu 73.** Tính đạo hàm trái $f'_-(1)$ và xét xem $f'(1)$ có tồn tại không với $f(x) = \begin{cases}x^2-5x+4, & x\ge 1 \\ e^{2x}-e^2, & x<1.\end{cases}$  
**Câu 74.** Hàm số $f(x) = x|3x-2|$ có khả vi tại $x=2/3$ không? Nếu có, tính $f'(2/3)$.  
**Câu 75.** Tính $f'(0)$ của hàm số $f(x) = \begin{cases}\dfrac{\ln(1+2x)}{2x}, & x>-1/2, x\neq 0 \\ 1, & x=0.\end{cases}$

---

## CHUYÊN ĐỀ 4. ĐẠO HÀM CẤP CAO, VI PHÂN CẤP CAO & MACLAURIN (24 câu)

**Quy trình nhanh:**
- **Công thức Leibniz:** $(uv)^{(n)} = \sum_{k=0}^n C_n^k u^{(k)} v^{(n-k)}$ (chọn $u$ là đa thức bậc nhỏ để chuỗi chỉ còn 1–3 số hạng).
- **Cách nhanh nhất khi tính $f^{(n)}(0)$ hoặc $d^n f(0)$:** Khai triển Maclaurin hàm $f(x)$, tìm hệ số $a_n$ của $x^n$, suy ra $f^{(n)}(0) = n!\cdot a_n$ và $d^n f(0) = f^{(n)}(0)\,dx^n$.
- **Hàm hữu tỷ:** Tách thành các phân thức đơn giản $\frac{A}{x-a}$ rồi dùng $\left(\frac{1}{x-a}\right)^{(n)} = \frac{(-1)^n n!}{(x-a)^{n+1}}$.

### 4A. Công thức Leibniz & Maclaurin tính $f^{(n)}(0)$, $d^n y(0)$
**Câu 76.** Cho $f(x) = (1+x)e^{x^2}$. Tính $f^{(100)}(0)$.  
**Câu 77.** Cho $f(x) = x^2(\sin 2x + e^{x^2})$. Tính $f^{(100)}(0)$.  
**Câu 78.** Cho $f(x) = x^{20}e^{3x}$. Tính $f^{(100)}(0)$.  
**Câu 79.** Cho $f(x) = (x^2+2)\sin x$. Tính $f^{(7)}(0)$.  
**Câu 80.** Cho $f(x) = (x^2+3)\cos x$. Tính $f^{(6)}(0)$.  
**Câu 81.** Cho $f(x) = (x^2+2)\ln(1+2x)$. Tính $f^{(5)}(0)$.  
**Câu 82.** Cho $y = x^2\sin x$. Tính $d^{21}y(0)$.  
**Câu 83.** Cho $y = x^2\ln(1+2x)$. Tính $d^{10}y(0)$.  
**Câu 84.** Cho $y = (x+5)e^{5x}$. Tính $d^2 y(0)$.  
**Câu 85.** Cho $y = x\ln x$. Tính $y''(1)$ và $y^{(50)}(1)$.

### 4B. Đạo hàm cấp cao bằng tách phân thức / chuỗi
**Câu 86.** Cho $y = \ln(1-4x^2)$. Tính $y^{(2026)}(0)$.  
**Câu 87.** Cho $f(x) = \dfrac{1}{x^2-3x+2}$. Tính $f^{(n)}(0)$.  
**Câu 88.** Cho $f(x) = \dfrac{4}{x^2+5x}$. Tính $f^{(10)}(1)$.  
**Câu 89.** Cho $f(x) = \arctan(5x)$. Tính $f^{(103)}(0)$.  
**Câu 90.** Cho $y = \dfrac{x}{x^2-1}$. Tính $y^{(n)}(x)$.  
**Câu 91.** Cho $y = e^x\cos x$. Tính $d^{20}y(0)$.

### 4C. Khai triển Maclaurin / Taylor & tìm hệ số
**Câu 92.** Tìm hệ số của $x^{2024}$ trong khai triển Maclaurin của $f(x) = \sin 2x$.  
**Câu 93.** Tìm hệ số của $x^2$ trong khai triển Maclaurin của $f(x) = \sqrt{4+x}$.  
**Câu 94.** Khai triển Maclaurin của $y = x\sin(x^2)$ đến $x^{11}$.  
**Câu 95.** Khai triển Maclaurin của $f(x) = \ln(1-x^2)$ đến $x^6$.  
**Câu 96.** Khai triển Maclaurin của $y = x\ln(1+2x)$ đến $o(x^3)$.  
**Câu 97.** Khai triển Maclaurin của $f(x) = \sin^2 x$ đến cấp 4.  
**Câu 98.** Khai triển Taylor của $f(x) = \tan x$ tại $x = \dfrac{\pi}{4}$ đến cấp 3.  
**Câu 99.** Tìm hệ số của $x^5 y^2$ trong khai triển Maclaurin của $z = e^{xy}\ln(1+x)$.

---

## CHUYÊN ĐỀ 5. ĐẠO HÀM HÀM ẨN (1 BIẾN), THAM SỐ & TIẾP TUYẾN (16 câu)

**Quy trình nhanh:**
- **Hàm ẩn $F(x, y) = 0$:** Đạo hàm hai vế theo $x$ (coi $y=y(x)$, nhớ nhân $y'$ khi đạo hàm $y$), hoặc dùng $y' = -\frac{F'_x}{F'_y}$. Tiếp tuyến tại $(x_0, y_0)$: $y - y_0 = y'(x_0)(x - x_0)$.
- **Đường cong tham số $x=x(t), y=y(t)$:** Tìm $t_0$ ứng với $(x_0, y_0)$, rồi $y'(x_0) = \frac{y'(t_0)}{x'(t_0)}$.

### 5A. Đạo hàm hàm ẩn & Tiếp tuyến đường cong ẩn
**Câu 100.** Viết phương trình tiếp tuyến của đường cong $2x^3+4y^2=6$ tại điểm $(1, 1)$.  
**Câu 101.** Viết phương trình tiếp tuyến của đường cong $x^3+5y^2=4$ tại điểm $(-1, 1)$.  
**Câu 102.** Cho hàm ẩn $y(x)$ xác định bởi $\arctan(y+x+1)+x^2y-4x=4$. Tính $y'(-1)$.  
**Câu 103.** Cho hàm ẩn $y=y(x)$ xác định bởi $x^3+y^5+6xy-8=0$. Tính $y'(1)$.  
**Câu 104.** Cho hàm ẩn $y=y(x)$ xác định bởi $3x+2y^3+x^2e^y=4$. Tính $y'(1)$.  
**Câu 105.** Phương trình $x^3-8y^3-(x-2y)^2=0$ xác định hàm ẩn $y=y(x)$. Viết phương trình tiếp tuyến tại $M(1, -1)$.  
**Câu 106.** Cho hàm ẩn $y=y(x)$ xác định bởi $x^5+y^3+4x^2y-6=0$. Tính $y'(1)$.  
**Câu 107.** Cho hàm ẩn $y=y(x)$ xác định bởi $yx^2+\dfrac{y^2}{x}=-y-8$. Tính $y'(x)$.  
**Câu 108.** Tìm $y'$ của hàm ẩn xác định bởi $x^3y-y^3x=a^4$.  
**Câu 109.** Tìm $y'$ của hàm ẩn xác định bởi $\arctan\dfrac{x+y}{a}=\dfrac{y}{a}$.

### 5B. Đường cong tham số & Tiếp tuyến
**Câu 110.** Viết phương trình tiếp tuyến tại điểm $M(1, 2)$ của đường cong $\begin{cases}x(t)=t^2-t+1 \\ y(t)=e^t+1.\end{cases}$  
**Câu 111.** Viết phương trình tiếp tuyến tại điểm $M(0, 0)$ của đường cong $\begin{cases}x=t+t^2 \\ y=t+\arctan t.\end{cases}$  
**Câu 112.** Viết phương trình tiếp tuyến tại điểm $M(1, 0)$ của đường cong $\begin{cases}x=1+t+t^3 \\ y=\sinh t.\end{cases}$  
**Câu 113.** Cho đường cong $\begin{cases}x=t^3+2t \\ y=t^4+t.\end{cases}$ Tính hệ số góc tiếp tuyến tại điểm có hoành độ bằng $3$.  
**Câu 114.** Hàm số $y(x)$ cho bởi $\begin{cases}x=1+4\arctan t \\ y=t^4+3t^2+4t-2.\end{cases}$ Tính $y'(1)$.  
**Câu 115.** Cho đường cong $\begin{cases}x=t^3+2t \\ y=t^2+3t.\end{cases}$ Tính hệ số góc tiếp tuyến tại điểm có hoành độ bằng $3$.

---

## CHUYÊN ĐỀ 6. CỰC TRỊ & GTLN–GTNN HÀM 1 BIẾN (16 câu)

**Quy trình nhanh:**
- **Cực trị:** Tìm TXĐ $D$, giải $f'(x)=0$ và tìm điểm $f'(x)$ KXD trên $D$, lập bảng biến thiên (chú ý các điểm $x_0$ mà $f'(x)$ không xác định như căn bậc lẻ $\sqrt[5]{x^3}$ vẫn có thể là điểm cực trị!).
- **GTLN–GTNN trên $[a, b]$:** Tính giá trị tại hai đầu mút $a, b$ và các điểm tới hạn trong $(a, b)$ rồi so sánh.

### 6A. Tìm cực trị hàm 1 biến
**Câu 116.** $f(x) = \dfrac{(\ln x)^6}{x^3}$  
**Câu 117.** $f(x) = \sqrt[5]{x^3(3x^2-5)}$  
**Câu 118.** $f(x) = x^5 - 5\ln x$  
**Câu 119.** $f(x) = x^3 - 3\ln x$  
**Câu 120.** $y = (2x+8)e^{2x}$  
**Câu 121.** $y = x(\ln x - 9)$  
**Câu 122.** $f(x) = \dfrac{\ln x}{x^6}$  
**Câu 123.** $f(x) = x e^{-x^2/2}$  
**Câu 124.** $y = x\ln^2 x$  
**Câu 125.** $y = x\sqrt{8-x^2}$

### 6B. Tìm GTLN, GTNN trên đoạn $[a, b]$
**Câu 126.** Tìm GTLN của $y = (1-x)e^{2x}$ trên $[0, 1]$.  
**Câu 127.** Tìm GTLN của $y = (2-x)e^x$ trên $[0, 2]$.  
**Câu 128.** Tìm GTLN, GTNN của $y = x^3-3x+2$ trên $[-2, 2]$.  
**Câu 129.** Tìm GTLN, GTNN của $y = \dfrac{x^2}{x^2+1}$ trên $[0, 1]$.  
**Câu 130.** Tìm GTLN, GTNN của $y = e^{-2x}(x^2+x+1)$ trên $[0, 4]$.  
**Câu 131.** Tìm GTLN, GTNN của $y = x - 2\ln x$ trên $[1, e]$.

---

## CHUYÊN ĐỀ 7. TÍCH PHÂN BẤT ĐỊNH & TÍCH PHÂN XÁC ĐỊNH (42 câu)

**Quy trình nhanh:**
- **Đổi biến:** Nhìn cặp hàm – đạo hàm ($\ln x$ và $\frac{1}{x}$; $e^x$; $\sin x$ và $\cos x$; $\arctan x$ và $\frac{1}{1+x^2}$).
- **Từng phần:** Thứ tự ưu tiên đặt $u$: **Log – Đa – Lượng – Mũ** ($\ln, \arcsin, \arctan$ luôn đặt làm $u$).
- **Hữu tỷ:** Bậc tử $\ge$ bậc mẫu $\Rightarrow$ chia đa thức; sau đó phân tích mẫu rồi tách hệ số bất định.
- **Vô tỷ dạng $\frac{Ax+B}{\sqrt{ax^2+bx+c}}$:** Tách tử theo đạo hàm biểu thức dưới căn + hằng số; dạng $\frac{dx}{x\sqrt{x^2+a^2}}$ đặt $t = \sqrt{x^2+a^2}$ hoặc $x = \frac{a}{t}$.

### 7A. Đổi biến cơ bản
**Câu 132.** $\displaystyle\int \dfrac{\sin(\ln x)}{x}\,dx$  
**Câu 133.** $\displaystyle\int \dfrac{x^5}{x^6-4}\,dx$  
**Câu 134.** $\displaystyle\int \dfrac{e^x}{e^{2x}+2}\,dx$  
**Câu 135.** $\displaystyle\int_0^1 \dfrac{e^x}{e^{2x}+9}\,dx$  
**Câu 136.** $\displaystyle\int_0^{\pi/2} \dfrac{\cos 3x}{5+2\sin 3x}\,dx$  
**Câu 137.** $\displaystyle\int_0^{\sqrt{2}/2} \dfrac{\arcsin x}{\sqrt{1-x^2}}\,dx$  
**Câu 138.** $\displaystyle\int_0^{\pi/2} \sin^{10}x\cos^3 x\,dx$  
**Câu 139.** $\displaystyle\int_0^1 (1-2x^2)e^{-x^2}\,dx$  
**Câu 140.** $\displaystyle\int e^{\sin^2 x}\sin 2x\,dx$  
**Câu 141.** $\displaystyle\int \dfrac{\sin(\tan x)}{\cos^2 x}\,dx$

### 7B. Tích phân từng phần chuẩn
**Câu 142.** $\displaystyle\int_0^{\sqrt{3}} x\arctan x\,dx$  
**Câu 143.** $\displaystyle\int_0^{\sqrt{3}} x^2\arctan x\,dx$  
**Câu 144.** $\displaystyle\int \ln(x^2+9)\,dx$  
**Câu 145.** $\displaystyle\int_0^1 x\operatorname{arccot} x\,dx$  
**Câu 146.** $\displaystyle\int_0^1 (x-2)\ln(x+1)\,dx$  
**Câu 147.** $\displaystyle\int_0^{\pi/2} x\cos(2x)\,dx$  
**Câu 148.** $\displaystyle\int_0^\pi x\sin(2x)\,dx$  
**Câu 149.** $\displaystyle\int_0^{1/2} \arcsin\sqrt{x}\,dx$  
**Câu 150.** $\displaystyle\int_0^1 \arctan\sqrt{x}\,dx$  
**Câu 151.** $\displaystyle\int_0^1 \ln^2(3x+1)\,dx$  
**Câu 152.** $\displaystyle\int_1^e \dfrac{\ln x}{x^3\sqrt{x}}\,dx$

### 7C. Tích phân phân thức hữu tỷ
**Câu 153.** $\displaystyle\int \dfrac{x^3+6x+1}{x^2+4}\,dx$  
**Câu 154.** $\displaystyle\int \dfrac{x^3+3x+4}{x^2+1}\,dx$  
**Câu 155.** $\displaystyle\int \dfrac{4x^2-x+1}{x^3+1}\,dx$  
**Câu 156.** $\displaystyle\int \dfrac{x-6}{(x+2)(x^2+4)}\,dx$  
**Câu 157.** $\displaystyle\int \dfrac{2x^2+2x+6}{(x^2+1)(x+2)}\,dx$  
**Câu 158.** $\displaystyle\int \dfrac{x^2+2}{(x-1)(x^2+x+1)}\,dx$  
**Câu 159.** $\displaystyle\int \dfrac{2x}{(x^2+1)(x^2+4)}\,dx$  
**Câu 160.** $\displaystyle\int \dfrac{4\,dx}{5x^2+2x+3}$  
**Câu 161.** $\displaystyle\int \dfrac{dx}{x^2-3x+2}$  
**Câu 162.** $\displaystyle\int \dfrac{dx}{x^3+8}$  
**Câu 163.** $\displaystyle\int \dfrac{dx}{x^3(x^2+1)}$

### 7D. Tích phân vô tỷ & lượng giác chuẩn
**Câu 164.** $\displaystyle\int \dfrac{dx}{x\sqrt{x^2+1}}$  
**Câu 165.** $\displaystyle\int x^3\sqrt{2x^2-1}\,dx$  
**Câu 166.** $\displaystyle\int_0^1 \dfrac{2x+3}{\sqrt{x^2+2x+2}}\,dx$  
**Câu 167.** $\displaystyle\int_{-1}^0 \dfrac{x+2}{\sqrt{x^2+2x+5}}\,dx$  
**Câu 168.** $\displaystyle\int \dfrac{x^2}{\sqrt{x^2+2x}}\,dx$  
**Câu 169.** $\displaystyle\int \dfrac{1-2x}{\sqrt{2x-x^2}}\,dx$  
**Câu 170.** $\displaystyle\int \dfrac{7\,dx}{\sqrt{3-2x-5x^2}}$  
**Câu 171.** $\displaystyle\int \dfrac{\sin^3 x}{\cos x+1}\,dx$  
**Câu 172.** $\displaystyle\int \dfrac{\sin x}{5\cos^2 x+4\cos x}\,dx$  
**Câu 173.** $\displaystyle\int_0^{\pi/2} \dfrac{dx}{2+\cos x}$

---

## CHUYÊN ĐỀ 8. TÍCH PHÂN SUY RỘNG (24 câu)

**Quy trình nhanh:**
- **Tính giá trị:** Thay cận vô cực (hoặc điểm kỳ dị) bằng $b \to +\infty$ (hoặc $a \to c^+$), tính tích phân xác định bình thường rồi lấy giới hạn.
- **Xét hội tụ / phân kỳ (không âm):**
  - Tại $+\infty$: $\int_1^{+\infty}\frac{dx}{x^\alpha}$ hội tụ $\Leftrightarrow \alpha > 1$; thay tương đương VCL (VD: $\sqrt[3]{x^6-x^2} \sim x^2$), hoặc kẹp $0 \le \frac{2+\cos^2 x}{\dots} \le \frac{3}{\dots}$ và $\ge \frac{2}{\dots}$.
  - Tại điểm kỳ dị $x=a$: $\int_a^b \frac{dx}{(x-a)^\alpha}$ hội tụ $\Leftrightarrow \alpha < 1$; thay tương đương VCB khi $x \to a$.
  - **Nhớ tách cận** nếu tích phân có cả điểm kỳ dị ở cận dưới (VD: $x=0$) lẫn cận $+\infty$!

### 8A. Tính giá trị tích phân suy rộng
**Câu 174.** $\displaystyle\int_0^{+\infty} x e^{-x^2}\,dx$  
**Câu 175.** $\displaystyle\int_{-\infty}^0 x e^x\,dx$  
**Câu 176.** $\displaystyle\int_0^{+\infty} (3x-2)e^{-x}\,dx$  
**Câu 177.** $\displaystyle\int_0^{+\infty} x\cdot 5^{-x}\,dx$  
**Câu 178.** $\displaystyle\int_0^{+\infty} \dfrac{dx}{e^{2x}+1}$  
**Câu 179.** $\displaystyle\int_0^{+\infty} \dfrac{dx}{(e^x+1)^2}$  
**Câu 180.** $\displaystyle\int_1^{+\infty} \dfrac{2\ln x+1}{(x+1)^3}\,dx$  
**Câu 181.** $\displaystyle\int_{-\infty}^{+\infty} \dfrac{dx}{(x^2+2x+2)^3}$  
**Câu 182.** $\displaystyle\int_0^{+\infty} \dfrac{x^2+1}{x^4+1}\,dx$  
**Câu 183.** $\displaystyle\int_{\sqrt{2}}^{+\infty} \dfrac{dx}{x\sqrt{x^4-3}}$

### 8B. Xét sự hội tụ, phân kỳ bằng tiêu chuẩn so sánh
**Câu 184.** $\displaystyle\int_0^1 \dfrac{\ln(x+1)}{(1-\cos x)\sqrt{x+1}}\,dx$  
**Câu 185.** $\displaystyle\int_0^1 \dfrac{e^x-1}{(1-\cos x)\sqrt{x+1}}\,dx$  
**Câu 186.** $\displaystyle\int_0^1 \dfrac{1-x^{\sin x}}{x\sqrt[3]{x}}\,dx$  
**Câu 187.** $\displaystyle\int_0^{+\infty} \dfrac{2x+1}{\sqrt[3]{x^6-x^2}}\,dx$  
**Câu 188.** $\displaystyle\int_1^{+\infty} \dfrac{2+\cos^2 x}{\sqrt[3]{x}}\,dx$  
**Câu 189.** $\displaystyle\int_1^{+\infty} \dfrac{1+\sin^2 x}{x\sqrt{x}}\,dx$  
**Câu 190.** $\displaystyle\int_1^{+\infty} \dfrac{2+\sin x}{x^2}\,dx$  
**Câu 191.** $\displaystyle\int_0^{+\infty} \dfrac{dx}{\sqrt[3]{e^x+\sin x-1}}$  
**Câu 192.** $\displaystyle\int_{2024}^{+\infty} \dfrac{x-\cos(2024x)}{\sqrt[4]{x^{13}}}\,dx$  
**Câu 193.** $\displaystyle\int_0^{+\infty} \dfrac{\arctan x}{\sqrt{5x^3+6x^4}}\,dx$  
**Câu 194.** $\displaystyle\int_0^1 \dfrac{dx}{x+\sin(x^2+x^3)}$  
**Câu 195.** $\displaystyle\int_1^{+\infty} \left(\sqrt{x^3+1}-x\sqrt{x}\right)dx$  
**Câu 196.** $\displaystyle\int_0^1 \dfrac{\sqrt[3]{1+3x}-1}{x\sqrt{x}}\,dx$  
**Câu 197.** Tìm số thực $m > 0$ để tích phân $\displaystyle\int_0^{+\infty} \dfrac{dx}{x^m+x^{2m}}$ hội tụ.

---

## CHUYÊN ĐỀ 9. TIỆM CẬN ĐƯỜNG CONG & ỨNG DỤNG TÍCH PHÂN (22 câu)

**Quy trình nhanh:**
- **Tiệm cận hàm tham số:** Xét các giá trị $t \to t_0$ (hoặc $\pm\infty$) làm $x(t)$ hoặc $y(t) \to \infty$:
  - $x \to x_0, y \to \infty \Rightarrow$ TCĐ $x = x_0$.
  - $x \to \infty, y \to y_0 \Rightarrow$ TCN $y = y_0$.
  - $x \to \infty, y \to \infty \Rightarrow$ tìm $a = \lim \frac{y}{x}$, $b = \lim(y-ax) \Rightarrow$ TCX $y = ax+b$.
- **Ứng dụng tích phân:**
  - Diện tích cực: $S = \frac{1}{2}\int_{\alpha}^{\beta} r^2(\varphi)\,d\varphi$.
  - Thể tích quay quanh $Ox$: $V_x = \pi\int_a^b (f^2(x) - g^2(x))\,dx$; quanh $Oy$: $V_y = 2\pi\int_a^b x|f(x)-g(x)|\,dx$ ($0\le a<b$); quanh $y=c$: $V = \pi\int_a^b |(f(x)-c)^2 - (g(x)-c)^2|\,dx$.
  - Độ dài cung: $L = \int_a^b \sqrt{1+(y')^2}\,dx$; Diện tích mặt tròn xoay quanh $Ox$: $S_x = 2\pi\int_a^b |y|\sqrt{1+(y')^2}\,dx$.

### 9A. Tiệm cận đồ thị hàm số & đường cong tham số
**Câu 198.** Tìm tiệm cận của đồ thị $y = \sqrt{x^2+1}$.  
**Câu 199.** Tìm tiệm cận xiên của đồ thị $y = \dfrac{x^2+3}{x-2}$.  
**Câu 200.** Tìm các tiệm cận của đồ thị $f(x) = 2\ln(1+e^{-2x})$.  
**Câu 201.** Tìm các tiệm cận của đồ thị $y = \dfrac{x\arctan x}{x+1}$.  
**Câu 202.** Tìm các tiệm cận của đường cong $\begin{cases}x(t)=\dfrac{2t}{1-t^3} \\ y(t)=\dfrac{t^2}{1-t}.\end{cases}$  
**Câu 203.** Tìm tiệm cận đứng, ngang, xiên của đường cong $\begin{cases}x=\dfrac{t^2}{t-1} \\ y=\dfrac{t}{t^2-1}.\end{cases}$  
**Câu 204.** Tìm các tiệm cận của đường cong $\begin{cases}x=\dfrac{4}{1-t^3} \\ y=\dfrac{1+t}{1-t^3}.\end{cases}$  
**Câu 205.** Tìm các tiệm cận của đường cong $\begin{cases}x=\dfrac{-2t}{t^3-1} \\ y=\dfrac{6t^2}{t^3-1}.\end{cases}$

### 9B. Diện tích hình phẳng (Descartes & tọa độ cực)
**Câu 206.** Tính diện tích hình phẳng giới hạn bởi hai parabol $y=x^2+5x+1$ và $y=2x^2+4x+1$.  
**Câu 207.** Tính diện tích hình phẳng giới hạn bởi parabol $y=x^2+4$ và đường thẳng $x-y+4=0$.  
**Câu 208.** Tính diện tích hình phẳng giới hạn bởi $y=x^3$ và các đường $y=x, y=4x$ ($x\ge 0$).  
**Câu 209.** Tính diện tích hình phẳng giới hạn bởi đường cong trong tọa độ cực $r = 2 + \cos\varphi$.  
**Câu 210.** Tính diện tích hình phẳng giới hạn bởi đường cong trong tọa độ cực $r = 4 + \cos\varphi$.

### 9C. Thể tích khối tròn xoay
**Câu 211.** Tính thể tích khối tròn xoay khi quay miền giới hạn bởi $y=2-x$, $y=\sqrt{x}$ và $y=0$ quanh trục $Ox$.  
**Câu 212.** Tính thể tích hình tròn xoay khi quay miền giới hạn bởi $y=x\sqrt[3]{x^3-1}$, $0\le x\le 1$ và trục $Ox$ quanh trục $Ox$ một vòng.  
**Câu 213.** Tính thể tích vật thể tròn xoay khi quay hình giới hạn bởi $y=(x-1)(3-x)$ và $y=0$ quanh trục $Oy$.  
**Câu 214.** Tính thể tích vật thể tròn xoay khi quay hình giới hạn bởi $y=x^2$ và $y=1$ quanh đường thẳng $y=2$ một vòng.  
**Câu 215.** Tính thể tích khối tròn xoay sinh ra khi quay hình tròn $(x-3)^2+(y-6)^2 \le 4$ quanh trục $Ox$ một vòng.

### 9D. Độ dài đường cong & Diện tích mặt tròn xoay
**Câu 216.** Tính độ dài đường cong $y = e^{x/2} + e^{-x/2}$ với $x \in [0, 1]$.  
**Câu 217.** Tính độ dài đường cong $C: y = \ln x$, $1 \le x \le 2$.  
**Câu 218.** Tính độ dài đường cong $y = 2\left(x-\dfrac{1}{9}\right)^{3/2}$, $4 \le x \le 9$.  
**Câu 219.** Tính diện tích mặt tròn xoay tạo thành khi quay đường $y = \sin x$, $\pi \le x \le \dfrac{3\pi}{2}$ quanh trục $Ox$.

---

## CHUYÊN ĐỀ 10. GIỚI HẠN DÃY DẠNG TỔNG TÍCH PHÂN (6 câu)

**Quy trình nhanh:** Rút $\dfrac{1}{n}$ ra ngoài để viết tổng thành $\dfrac{1}{n}\sum_{k=1}^n f\left(\dfrac{k}{n}\right) \xrightarrow{n\to\infty} \displaystyle\int_0^1 f(x)\,dx$. Với biểu thức tích $\sqrt[n]{\dots}$, lấy $\ln$ để đưa về tổng.

**Câu 220.** $\lim_{n\to+\infty}\displaystyle\sum_{i=1}^n \dfrac{i}{n^2+i^2}$  
**Câu 221.** $\lim_{n\to+\infty}\displaystyle\sum_{i=1}^n \dfrac{i^2}{n^3+i^3}$  
**Câu 222.** $\lim_{n\to\infty}\displaystyle\sum_{k=1}^n \dfrac{1}{\sqrt{4n^2-k^2}}$  
**Câu 223.** $\lim_{n\to+\infty}\dfrac{1}{n}\left(\sqrt[5]{1+\dfrac{1}{n}}+\sqrt[5]{1+\dfrac{2}{n}}+\dots+\sqrt[5]{1+\dfrac{n}{n}}\right)$  
**Câu 224.** $\lim_{n\to\infty}\ln\dfrac{\sqrt[n]{(n+1)(n+2)\dots(2n)}}{n}$  
**Câu 225.** $\lim_{n\to\infty}\left(\dfrac{1}{n\alpha}+\dfrac{1}{n\alpha+\beta}+\dots+\dfrac{1}{n\alpha+(n-1)\beta}\right)$ ($\alpha, \beta > 0$)

---

## CHUYÊN ĐỀ 11. HÀM SỐ NHIỀU BIẾN SỐ (35 câu)

**Quy trình nhanh:**
- **Giới hạn tại $(0,0)$:** Nếu bậc tử $>$ bậc mẫu $\Rightarrow$ dùng kẹp $|x| \le r, |y| \le r$ (hoặc $|xy| \le \frac{x^2+y^2}{2}$) để suy ra $\lim = 0$. Nếu bậc tử $\le$ bậc mẫu $\Rightarrow$ thử các đường $y=kx$ (hoặc $x=ky^2$) để chứng minh không tồn tại.
- **Vi phân & gần đúng:** $dz = z'_x dx + z'_y dy$; $d^2 z = z''_{xx}dx^2 + 2z''_{xy}dxdy + z''_{yy}dy^2$; $f(x_0+\Delta x, y_0+\Delta y) \approx f(x_0, y_0) + f'_x(x_0,y_0)\Delta x + f'_y(x_0,y_0)\Delta y$.
- **Hàm ẩn $F(x, y, z) = 0$:** $z'_x = -\frac{F'_x}{F'_z}$, $z'_y = -\frac{F'_y}{F'_z}$.
- **Cực trị tự do hàm 2 biến:** Giải hệ $z'_x=0, z'_y=0$ tìm điểm dừng $(x_0, y_0)$. Tính $A=z''_{xx}, B=z''_{xy}, C=z''_{yy}$, $\Delta = AC - B^2$:
  - $\Delta > 0, A > 0 \Rightarrow$ Cực tiểu; $\Delta > 0, A < 0 \Rightarrow$ Cực đại; $\Delta < 0 \Rightarrow$ Không phải cực trị.

### 11A. Giới hạn & Liên tục hàm 2 biến
**Câu 226.** $\lim_{(x,y)\to(0,0)}\dfrac{x^3-y^4+x\sqrt[3]{y}}{\sqrt{2x^2+3y^2}}$  
**Câu 227.** $\lim_{(x,y)\to(0,0)}\dfrac{x^3+y^3}{x^2+y^2}$  
**Câu 228.** $\lim_{(x,y)\to(0,0)}\dfrac{x^2\sin y + y^2\sin x}{x^2+y^2}$  
**Câu 229.** $\lim_{(x,y)\to(0,0)} x^2\ln(x^2+y^2)$  
**Câu 230.** $\lim_{(x,y)\to(0,0)}\dfrac{xy}{x^2-2y^2}$  
**Câu 231.** Chứng minh hàm số $f(x,y) = \begin{cases}\dfrac{x^2y}{x^2+6y^2}, & (x,y)\neq(0,0) \\ 0, & (x,y)=(0,0)\end{cases}$ liên tục trên $\mathbb{R}^2$.  
**Câu 232.** Tìm $a$ để hàm số $f(x,y) = \begin{cases}\dfrac{2x^2y-y^2x+y^2-4xy+2y}{x^2+y^2-2x+1}, & (x,y)\neq(1,0) \\ a, & (x,y)=(1,0)\end{cases}$ liên tục trên $\mathbb{R}^2$.

### 11B. Đạo hàm riêng, Vi phân toàn phần & Tính gần đúng
**Câu 233.** Tính $f'_y(1, 0)$ biết $f(x,y) = x^2\ln(x+y)$.  
**Câu 234.** Cho $f(x,y) = (x+1)e^{x+3y}$. Tính $\dfrac{\partial^{10}f}{\partial x^{10}}(x,y)$ và $\dfrac{\partial^{10}f}{\partial y^{10}}(x,y)$.  
**Câu 235.** Tính vi phân $df(1, 1)$ của $f(x,y) = xy - x^4 - 2y^2$.  
**Câu 236.** Tính $dz(-1, 1)$ với $z = x\ln(2x+3y^2)$.  
**Câu 237.** Tính $d^2 f(1, 0)$ với $f(x,y) = xe^y$.  
**Câu 238.** Tính $dz(1, 1)$ với $z = y^{2x}$.  
**Câu 239.** Cho $f(x,y) = \begin{cases}\dfrac{x^2\arctan x}{x^2+3y^2}, & (x,y)\neq(0,0) \\ 0, & (x,y)=(0,0).\end{cases}$ Tính $\dfrac{\partial f}{\partial x}(0,0)$ và $\dfrac{\partial f}{\partial y}(0,0)$.  
**Câu 240.** Ứng dụng vi phân toàn phần, tính gần đúng $\ln\left(\sqrt[3]{0{,}97} + \sqrt[4]{0{,}98} - 1\right)$.  
**Câu 241.** Ứng dụng vi phân toàn phần, tính gần đúng $\sqrt[3]{(1{,}04)^3 + (1{,}97)^2 + 3}$.  
**Câu 242.** Ứng dụng vi phân toàn phần, tính gần đúng $(1{,}02)^{1{,}01}$.

### 11C. Đạo hàm hàm ẩn & hàm hợp nhiều biến
**Câu 243.** Tính $z'_x(0, 1)$ biết $z=z(x,y)$ xác định bởi $e^z + xy + z^3 = 1$.  
**Câu 244.** Tính $z'_x(0, 1)$ và $z'_y(0, 1)$ biết $2x^2y + 4y^2 + x^2z + z^3 = 3$.  
**Câu 245.** Tính $z'_x, z'_y$ của hàm ẩn xác định bởi $x + y + z = e^z$.  
**Câu 246.** Cho $f:\mathbb{R}\to\mathbb{R}$ khả vi và $z = f(5x^2+y^2)$. Tính $A = yz'_x - 5xz'_y$.  
**Câu 247.** Cho $f(x,y) = y\sqrt{x^2+2y^2}$. Rút gọn biểu thức $xf'_x + yf'_y$.  
**Câu 248.** Tìm $z'_x, z'_y$ của hàm hợp $z = e^{u^2-2v^2}$ với $u = \cos x$, $v = \sqrt{x^2+y^2}$.

### 11D. Cực trị tự do hàm 2 biến
**Câu 249.** Tìm các điểm cực trị của $f(x,y) = xy - x^4 - 2y^2$.  
**Câu 250.** Tìm các điểm cực trị của $f(x,y) = 8xy^3 - 8x + 3y^2$.  
**Câu 251.** Tìm cực trị của $f(x,y) = x^4 + y^4 - x^2 - 2xy - y^2$.  
**Câu 252.** Tìm các điểm cực trị của $f(x,y) = 3x^2(y+1) - x^3 - (y+1)^4 - 5$.  
**Câu 253.** Tìm cực trị của $z = x^3 + 3xy - 9x - y + y^2 + 4$.  
**Câu 254.** Tìm các cực trị địa phương của $f(x,y) = \dfrac{2}{x} + \dfrac{3}{y} - \dfrac{xy}{6}$.  
**Câu 255.** Tìm cực trị của $z = xy + \dfrac{8}{x} + \dfrac{1}{y}$ ($x\neq 0, y\neq 0$).  
**Câu 256.** Tìm cực trị của $f(x,y) = e^y(x^2+4xy)$.

### 11E. GTLN – GTNN hàm 2 biến trên miền đóng bị chặn
**Câu 257.** Tìm GTLN và GTNN của $f(x,y) = x^2+y^2-xy-2x-2y$ trên $D: x^2+y^2 \le 8$.  
**Câu 258.** Tìm GTLN và GTNN của $z = x^2+2xy-y^2$ trên $D: x^2+y^2 \le 1$.  
**Câu 259.** Tìm GTLN và GTNN của $z(x,y) = y\cos x$ trên $D: 0 \le x \le \pi,\ 0 \le y \le \pi$.  
**Câu 260.** Tìm GTLN và GTNN của $z = x^2+y^2+xy-7x-8y$ trên tam giác giới hạn bởi $x=0, y=0, x+y=6$.

---

## ĐÁP ÁN / ĐÁP SỐ THAM KHẢO

### Chuyên đề 1 (Câu 1 – 20)
1. $[1, 2]$
2. $[-1, 0]$
3. $\left(-\infty, -\dfrac{1}{3}\right)$
4. $\left(-\infty, -\dfrac{1}{4}\right)$
5. $(-\infty, 0]$
6. $\left(\dfrac{1}{2}, 1\right]$
7. $[1, 2]$
8. TXĐ: $[-1, 1]$; MGT: $\left[-\dfrac{3\pi}{4}, \dfrac{3\pi}{4}\right]$
9. $1 < x^2+y^2 < 2$
10. $1 < x^2+y^2 < 2$
11. $1 \le x^2+y^2 \le 4$
12. $x \neq 0$ và $|y-1| \le |x|$
13. $\left[\dfrac{\pi}{4}, \dfrac{\pi}{2}\right)$
14. $\left[0, \dfrac{\pi}{4}\right]$
15. $\left[\dfrac{\pi}{4}, \dfrac{\pi}{2}\right]$
16. $(2, +\infty)$
17. $(-\infty, 0]$
18. $[-1, 1]$
19. $y^{-1}(x) = \dfrac{x+1}{x-2}$ ($x \neq 2$)
20. $y^{-1}(x) = \dfrac{1-x}{1+x}$ ($x \neq -1$)

### Chuyên đề 2 (Câu 21 – 55)
21. $1$
22. $2$
23. $\dfrac{1}{2}$
24. $\dfrac{1}{2}$
25. $\dfrac{1}{2}$
26. $\dfrac{4}{\ln(3/2)}$
27. $1$
28. $1$
29. $\dfrac{1}{2}$
30. $1$
31. $\dfrac{2}{\pi}$
32. $2$
33. $\dfrac{4}{3}$
34. $-\dfrac{1}{3}$
35. $\dfrac{1}{3}$
36. $\dfrac{1}{2}$
37. $\dfrac{2021}{2023}$
38. $\dfrac{\sqrt{2}}{5}$
39. $5^5(1 - \ln 5)$
40. $\dfrac{16(\ln 2 - 1)}{3\pi}$
41. $\dfrac{\pi}{4}$
42. $-\dfrac{1}{12}$
43. $e^2$
44. $e$
45. $e^{-6}$
46. $27$
47. $1$
48. $1$
49. $1$
50. $e^{-1/2}$
51. $5$
52. $0$
53. $\sqrt{3}$
54. $0$
55. $2$

### Chuyên đề 3 (Câu 56 – 75)
56. $\alpha(x) \sim 8x^4, \beta(x) \sim \frac{x^4}{2} \Rightarrow$ cùng bậc ($\lim \frac{\alpha}{\beta} = 16$).
57. $\alpha(x) \sim -\frac{x^2}{2}, \beta(x) \sim \frac{x^3}{2} \Rightarrow \alpha$ bậc thấp hơn $\beta$.
58. $\alpha(x) \sim 2x, \beta(x) \sim 2x \Rightarrow \alpha$ và $\beta$ tương đương.
59. $\alpha(x) \sim 2x, \beta(x) \sim 2x \Rightarrow \alpha$ và $\beta$ tương đương.
60. $a = \dfrac{1}{2}$
61. $a = \dfrac{1}{4}$
62. $a = 1$
63. $b = 0, a = -\dfrac{\pi}{2}$
64. $a = 1$ (với mọi $b \in \mathbb{R}$)
65. $x = 0$: điểm gián đoạn loại I bỏ được ($\lim_{x\to 0}\frac{\arcsin x}{\sin x} = 1$).
66. $x=0$: liên tục; $x=1$: loại I không bỏ được ($f(1^+)=0, f(1^-)=1$).
67. Loại I không bỏ được ($f(\pi^+)=0, f(\pi^-)=17$).
68. Loại I bỏ được ($f(2^+)=f(2^-)=2$).
69. $x=0$: loại I không bỏ được ($f(0^+)=0, f(0^-)=-1$).
70. $x = k\pi$ ($k\in\mathbb{Z}$): loại II ($\lim = \pm\infty$); $x = \frac{\pi}{2}+k\pi$ ($k\in\mathbb{Z}$): loại I bỏ được ($\lim = 0$).
71. $f'_+(0) = 0,\ f'_-(0) = 0$.
72. Khả vi tại $x=1$ với $f'(1) = 2$ (vì $f(1^+)=f(1^-)=f(1)=1$ và $f'_+(1)=f'_-(1)=2$).
73. $f'_-(1) = 2e^2$. Vì $f'_+(1) = -3 \neq f'_-(1) = 2e^2$ nên không tồn tại $f'(1)$.
74. Không khả vi tại $x=2/3$ ($f'_+(2/3)=2, f'_-(2/3)=-2$).
75. $f'(0) = -1$ (dùng định nghĩa đạo hàm và Maclaurin $\ln(1+2x) = 2x - 2x^2 + o(x^2)$).

### Chuyên đề 4 (Câu 76 – 99)
76. $\dfrac{100!}{50!}$
77. $\dfrac{100!}{49!}$
78. $\dfrac{100!\cdot 3^{80}}{80!}$
79. $40$
80. $27$
81. $1856$
82. $-420\,dx^{21}$
83. $-32\cdot 10!\,dx^{10}$
84. $135\,dx^2$
85. $y''(1) = 1$, $y^{(50)}(1) = 48!$
86. $-\dfrac{2026!\cdot 4^{1013}}{1013}$
87. $n!\left(1 - \dfrac{1}{2^{n+1}}\right)$
88. $\dfrac{4}{5}\cdot 10!\left(1 - \dfrac{1}{6^{11}}\right)$
89. $-102!\cdot 5^{103}$
90. $\dfrac{(-1)^n n!}{2}\left(\dfrac{1}{(x-1)^{n+1}} + \dfrac{1}{(x+1)^{n+1}}\right)$
91. $-2^{10}\,dx^{20}$
92. $0$
93. $-\dfrac{1}{64}$
94. $x^3 - \dfrac{x^7}{6} + \dfrac{x^{11}}{120} + o(x^{11})$
95. $-x^2 - \dfrac{x^4}{2} - \dfrac{x^6}{3} + o(x^6)$
96. $2x^2 - 2x^3 + o(x^3)$
97. $x^2 - \dfrac{x^4}{3} + o(x^4)$
98. $1 + 2\left(x-\frac{\pi}{4}\right) + 2\left(x-\frac{\pi}{4}\right)^2 + \dfrac{8}{3}\left(x-\frac{\pi}{4}\right)^3 + o\left(\left(x-\frac{\pi}{4}\right)^3\right)$
99. $\dfrac{1}{6}$ (từ $\frac{x^2 y^2}{2}\cdot \frac{x^3}{3}$)

### Chuyên đề 5 (Câu 100 – 115)
100. $3x + 4y - 7 = 0$
101. $3x + 10y - 7 = 0$
102. $y'(-1) = \dfrac{3}{2}$
103. $y'(1) = -\dfrac{9}{11}$
104. $y'(1) = -3$
105. $9x + 12y + 3 = 0 \Leftrightarrow 3x + 4y + 1 = 0$
106. $y'(1) = -\dfrac{13}{7}$
107. $y'(x) = \dfrac{y^2 - 2x^3 y}{x^3 + 2xy + x^2}$
108. $y' = \dfrac{y^3 - 3x^2 y}{x^3 - 3xy^2}$
109. $y' = \dfrac{a^2}{(x+y)^2}$
110. $y - 2 = x - 1 \Leftrightarrow y = x + 1$
111. $y = 2x$
112. $y = x - 1$
113. $k = 1$ (ứng với $t=1$)
114. $y'(1) = 1$ (ứng với $t=0$)
115. $k = 1$ (ứng với $t=1$)

### Chuyên đề 6 (Câu 116 – 131)
116. CĐ tại $x=e^2$ ($y_{\text{CĐ}} = \frac{64}{e^6}$); CT tại $x=1$ ($y_{\text{CT}} = 0$).
117. CĐ tại $x=-1$ ($y_{\text{CĐ}} = \sqrt[5]{2}$); CT tại $x=1$ ($y_{\text{CT}} = -\sqrt[5]{2}$); $x=0$ là điểm uốn (không đạt cực trị).
118. CT tại $x=1$ ($y_{\text{CT}} = 1$).
119. CT tại $x=1$ ($y_{\text{CT}} = 1$).
120. CT tại $x = -\frac{9}{2}$ ($y_{\text{CT}} = -e^{-9}$).
121. CT tại $x = e^8$ ($y_{\text{CT}} = -e^8$).
122. CĐ tại $x = e^{1/6}$ ($y_{\text{CĐ}} = \frac{1}{6e}$).
123. CĐ tại $x=1$ ($y_{\text{CĐ}} = e^{-1/2}$); CT tại $x=-1$ ($y_{\text{CT}} = -e^{-1/2}$).
124. CĐ tại $x = e^{-2}$ ($y_{\text{CĐ}} = \frac{4}{e^2}$); CT tại $x=1$ ($y_{\text{CT}} = 0$).
125. CĐ tại $x=2$ ($y_{\text{CĐ}} = 4$); CT tại $x=-2$ ($y_{\text{CT}} = -4$).
126. $\max_{[0,1]} y = \dfrac{e}{2}$ (tại $x = \frac{1}{2}$).
127. $\max_{[0,2]} y = e$ (tại $x = 1$).
128. $\max_{[-2,2]} y = 4$ (tại $x=-1, 2$); $\min_{[-2,2]} y = 0$ (tại $x=-2, 1$).
129. $\max_{[0,1]} y = \dfrac{1}{2}$; $\min_{[0,1]} y = 0$.
130. $\max_{[0,4]} y = 1$ (tại $x=0$); $\min_{[0,4]} y = 21e^{-8}$ (tại $x=4$).
131. $\max_{[1,e]} y = 1$ (tại $x=1$); $\min_{[1,e]} y = 2 - 2\ln 2$ (tại $x=2$).

### Chuyên đề 7 (Câu 132 – 173)
132. $-\cos(\ln x) + C$
133. $\dfrac{1}{6}\ln|x^6-4| + C$
134. $\dfrac{1}{\sqrt{2}}\arctan\dfrac{e^x}{\sqrt{2}} + C$
135. $\dfrac{1}{3}\left(\arctan\dfrac{e}{3} - \arctan\dfrac{1}{3}\right)$
136. $\dfrac{1}{6}\ln\dfrac{3}{5}$
137. $\dfrac{\pi^2}{32}$
138. $\dfrac{1}{11} - \dfrac{1}{13} = \dfrac{2}{143}$
139. $\dfrac{1}{e}$
140. $e^{\sin^2 x} + C$
141. $-\cos(\tan x) + C$
142. $\dfrac{2\pi}{3} - \dfrac{\sqrt{3}}{2}$
143. $\dfrac{\pi}{\sqrt{3}} - \dfrac{1}{2} + \dfrac{\ln 2}{3}$
144. $x\ln(x^2+9) - 2x + 6\arctan\dfrac{x}{3} + C$
145. $\dfrac{1}{2}$
146. $\dfrac{9}{4} - 4\ln 2$
147. $-\dfrac{1}{2}$
148. $-\dfrac{\pi}{2}$
149. $\dfrac{1}{4}$
150. $\dfrac{\pi}{2} - 1$
151. $\dfrac{4\ln^2 4 - 8\ln 4 + 6}{3}$
152. $\dfrac{4 - 14e^{-5/2}}{25}$
153. $\dfrac{x^2}{2} + \ln(x^2+4) + \dfrac{1}{2}\arctan\dfrac{x}{2} + C$
154. $\dfrac{x^2}{2} + \ln(x^2+1) + 4\arctan x + C$
155. $2\ln|x+1| + \ln(x^2-x+1) + \dfrac{2}{\sqrt{3}}\arctan\dfrac{2x-1}{\sqrt{3}} + C$
156. $-\ln|x+2| + \dfrac{1}{2}\ln(x^2+4) - \dfrac{1}{2}\arctan\dfrac{x}{2} + C$
157. $2\ln|x+2| + 2\arctan x + C$
158. $\ln|x-1| + \dfrac{2}{\sqrt{3}}\arctan\dfrac{2x+1}{\sqrt{3}} + C$
159. $\dfrac{1}{3}\ln\dfrac{x^2+1}{x^2+4} + C$
160. $\dfrac{4}{\sqrt{14}}\arctan\dfrac{5x+1}{\sqrt{14}} + C$
161. $\ln\left|\dfrac{x-2}{x-1}\right| + C$
162. $\dfrac{1}{12}\ln|x+2| - \dfrac{1}{24}\ln(x^2-2x+4) + \dfrac{1}{4\sqrt{3}}\arctan\dfrac{x-1}{\sqrt{3}} + C$
163. $-\dfrac{1}{2x^2} - \ln|x| + \dfrac{1}{2}\ln(x^2+1) + C$
164. $\ln\left|\dfrac{\sqrt{x^2+1}-1}{x}\right| + C$
165. $\dfrac{1}{20}(2x^2-1)^{5/2} + \dfrac{1}{12}(2x^2-1)^{3/2} + C$
166. $2(\sqrt{5}-\sqrt{2}) + \ln\dfrac{2+\sqrt{5}}{1+\sqrt{2}}$
167. $\sqrt{5} - 2 + \ln\dfrac{1+\sqrt{5}}{2}$
168. $\left(\dfrac{x}{2} - \dfrac{3}{2}\right)\sqrt{x^2+2x} + \dfrac{3}{2}\ln\left|x+1+\sqrt{x^2+2x}\right| + C$
169. $2\sqrt{2x-x^2} - \arcsin(x-1) + C$
170. $\dfrac{7}{\sqrt{5}}\arcsin\dfrac{5x+1}{4} + C$
171. $\dfrac{\cos^2 x}{2} - \cos x + C$
172. $\dfrac{1}{4}\ln\left|\dfrac{5\cos x+4}{\cos x}\right| + C$
173. $\dfrac{\pi}{3\sqrt{3}}$

### Chuyên đề 8 (Câu 174 – 197)
174. $\dfrac{1}{2}$
175. $-1$
176. $1$
177. $\dfrac{1}{(\ln 5)^2}$
178. $\dfrac{\ln 2}{2}$
179. $\ln 2 - \dfrac{1}{2}$
180. $\ln 2 - \dfrac{3}{8}$
181. $\dfrac{3\pi}{8}$
182. $\dfrac{\pi}{\sqrt{2}}$
183. $\dfrac{\pi}{6\sqrt{3}}$
184. Phân kỳ (tại $0$: tương đương $\frac{2}{x}$)
185. Phân kỳ (tại $0$: tương đương $\frac{2}{x}$)
186. Hội tụ (tại $0^+$: $1-x^{\sin x} \sim -x\ln x$, biểu thức dưới dấu tích phân $\sim \frac{-\ln x}{x^{1/3}}$, so sánh với $\frac{1}{x^{1/2}}$ cho $\lim = 0$).
187. Phân kỳ (tại $x=0$ và $x=1$ đều hội tụ với bậc kỳ dị $2/3 < 1$ và $1/3 < 1$; tại $+\infty$ tương đương $\frac{2}{x}$ nên phân kỳ).
188. Phân kỳ (lớn hơn $\frac{2}{x^{1/3}}$)
189. Hội tụ (nhỏ hơn $\frac{2}{x^{3/2}}$)
190. Hội tụ (nhỏ hơn $\frac{3}{x^2}$)
191. Hội tụ (tại $0$: tương đương $\frac{1}{\sqrt[3]{2x}}$ hội tụ; tại $+\infty$: tương đương $e^{-x/3}$ hội tụ)
192. Hội tụ (tại $+\infty$: tương đương $\frac{1}{x^{9/4}}$)
193. Hội tụ (tại $0$: tương đương $\frac{x}{\sqrt{5}x^{3/2}} = \frac{1}{\sqrt{5}x^{1/2}}$; tại $+\infty$: tương đương $\frac{\pi/2}{\sqrt{6}x^2}$)
194. Phân kỳ (tại $0$: tương đương $\frac{1}{x}$)
195. Hội tụ (nhân liên hợp: $\frac{1}{\sqrt{x^3+1}+x\sqrt{x}} \sim \frac{1}{2x^{3/2}}$)
196. Hội tụ (tại $0$: tương đương $\frac{1}{\sqrt{x}}$)
197. $\dfrac{1}{2} < m < 1$ (tại $0$ cần $m<1$, tại $+\infty$ cần $2m>1$)

### Chuyên đề 9 (Câu 198 – 219)
198. TCX: $y = x$ (khi $x\to+\infty$) và $y = -x$ (khi $x\to-\infty$).
199. TCX: $y = x + 2$.
200. TCN: $y = 0$ (khi $x\to+\infty$); TCX: $y = -4x$ (khi $x\to-\infty$).
201. TCĐ: $x = -1$; TCN: $y = \dfrac{\pi}{2}$ (khi $x\to+\infty$) và $y = -\dfrac{\pi}{2}$ (khi $x\to-\infty$).
202. TCĐ: $x = 0$; TCX: $y = \dfrac{3}{2}x - 2$.
203. TCĐ: $x = -\dfrac{1}{2}$; TCN: $y = 0$; TCX: $y = \dfrac{1}{2}x - \dfrac{3}{4}$.
204. TCX: $y = \dfrac{1}{2}x - \dfrac{1}{3}$.
205. TCX: $y = -3x + 2$.
206. $\dfrac{1}{6}$
207. $\dfrac{1}{6}$
208. $\dfrac{15}{4}$
209. $\dfrac{9\pi}{2}$
210. $\dfrac{33\pi}{2}$
211. $\dfrac{5\pi}{6}$
212. $\dfrac{\pi}{5}$
213. $\dfrac{16\pi}{3}$
214. $\dfrac{56\pi}{15}$
215. $48\pi^2$
216. $e^{1/2} - e^{-1/2} = 2\sinh\dfrac{1}{2}$
217. $\sqrt{5} - \sqrt{2} + \ln\dfrac{2(1+\sqrt{2})}{1+\sqrt{5}}$
218. $38$
219. $\pi\left(\sqrt{2} + \ln(1+\sqrt{2})\right)$

### Chuyên đề 10 (Câu 220 – 225)
220. $\dfrac{1}{2}\ln 2$
221. $\dfrac{1}{3}\ln 2$
222. $\dfrac{\pi}{6}$
223. $\dfrac{5}{6}(2\sqrt[5]{2} - 1)$
224. $2\ln 2 - 1$
225. $\dfrac{1}{\beta}\ln\left(1 + \dfrac{\beta}{\alpha}\right)$

### Chuyên đề 11 (Câu 226 – 260)
226. $0$ (dùng $|x| \le \sqrt{x^2+y^2}, |y| \le \sqrt{x^2+y^2}$)
227. $0$
228. $0$
229. $0$
230. Không tồn tại (thử $y = kx$)
231. Liên tục tại mọi $(x,y) \neq (0,0)$ và $\left|\frac{x^2 y}{x^2+6y^2}\right| \le |y| \to 0 = f(0,0)$.
232. $a = 0$ (phân tích tử: $y(x-1)(2x-y-2)$).
233. $f'_y(1, 0) = 1$
234. $\dfrac{\partial^{10}f}{\partial x^{10}} = (x+11)e^{x+3y}$; $\dfrac{\partial^{10}f}{\partial y^{10}} = 3^{10}(x+1)e^{x+3y}$.
235. $df(1, 1) = -3\,dx - 3\,dy$
236. $dz(-1, 1) = -2\,dx - 6\,dy$
237. $d^2 f(1, 0) = 2\,dx\,dy + dy^2$
238. $dz(1, 1) = 2\,dy$
239. $\dfrac{\partial f}{\partial x}(0,0) = 0$, $\dfrac{\partial f}{\partial y}(0,0) = 0$.
240. $\approx -0{,}015$
241. $\approx 2{,}00$ (với $x_0=1, y_0=2, f(1,2)=2, \Delta x = 0{,}04, \Delta y = -0{,}03 \Rightarrow 2 + \frac{1}{4}(0{,}04) + \frac{1}{3}(-0{,}03) = 2$).
242. $\approx 1{,}02$
243. $z'_x(0, 1) = -1$
244. $z'_x(0, 1) = 0$, $z'_y(0, 1) = -\dfrac{8}{3}$ (tại $(0,1)$ có $z=-1$).
245. $z'_x = z'_y = \dfrac{1}{e^z - 1}$ ($z \neq 0$).
246. $A = 0$
247. $2f(x, y)$
248. $z'_x = (-2\sin x\cos x - 4x)e^{u^2-2v^2}$, $z'_y = -4y e^{u^2-2v^2}$.
249. CĐ tại $\left(\frac{1}{4}, \frac{1}{16}\right)$ và $\left(-\frac{1}{4}, -\frac{1}{16}\right)$ ($f_{\text{CĐ}} = \frac{1}{128}$); $(0,0)$ không là cực trị.
250. Không có cực trị (điểm dừng $\left(-\frac{1}{4}, 1\right)$ có $AC-B^2 < 0$).
251. CT tại $(1, 1)$ và $(-1, -1)$ ($f_{\text{CT}} = -2$); $(0,0)$ không là cực trị.
252. CĐ tại $(6, 2)$ ($f_{\text{CĐ}} = 22$); $(0,-1)$ không là cực trị.
253. CT tại $\left(\dfrac{5}{2}, -\dfrac{13}{4}\right)$ ($z_{\text{CT}} = -\dfrac{215}{16}$); $(-1, 2)$ không là cực trị.
254. CĐ tại $(-2, -3)$ ($f_{\text{CĐ}} = -3$).
255. CT tại $\left(4, \dfrac{1}{2}\right)$ ($z_{\text{CT}} = 6$).
256. CT tại $(4, -2)$ ($f_{\text{CT}} = -16e^{-2}$); $(0,0)$ không là cực trị.
257. $\max_D f = 14$ tại $(-2, -2)$; $\min_D f = -4$ tại $(2, 2)$.
258. $\max_D z = \sqrt{2}$; $\min_D z = -\sqrt{2}$.
259. $\max_D z = \pi$ tại $(0, \pi)$; $\min_D z = -\pi$ tại $(\pi, \pi)$.
260. $\max_D z = 0$ tại $(0, 0)$; $\min_D z = -19$ tại $(2, 3)$.
