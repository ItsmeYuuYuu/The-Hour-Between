# GIỜ TRÙNG --- GAME DESIGN & DEVELOPMENT PLAN

> **Tên dự án:** Giờ Trùng\
> **Tên tiếng Anh tạm thời:** The Hour Between\
> **Thể loại:** Psychological horror / First-person walking simulator /
> Environmental puzzle\
> **Nền tảng mục tiêu:** Web browser desktop trước, có thể mở rộng sang
> PC build\
> **Trạng thái:** Concept + production plan\
> **Tài liệu liên quan:** `SKILL.md`, `ART_DIRECTION.md`

------------------------------------------------------------------------

## 1. Tầm nhìn dự án

**Giờ Trùng** là game kinh dị tâm lý góc nhìn thứ nhất, lấy bối cảnh một
căn nhà ống cũ ở Sài Gòn. Người chơi trở về căn nhà của gia đình sau
nhiều năm xa cách. Mỗi lần ngủ, tỉnh dậy hoặc bước qua một ngưỡng không
gian nhất định, căn nhà chuyển sang một lớp thời gian khác: 1994, 2007,
2015, 2023 hoặc 2026.

Căn nhà không đơn thuần là một địa điểm bị ma ám. Nó là nơi ký ức của
nhiều thế hệ bị chồng lên nhau. Những đồ vật quen thuộc thay đổi vị trí,
căn phòng biến mất, người thân xuất hiện ở tuổi khác nhau, và có những
cái tên tuyệt đối không nên được nhắc lại.

Thần Trùng không xuất hiện rõ ràng như một quái vật để người chơi chiến
đấu. Nó hiện diện qua dấu vết: lông quạ đen, mỏ đỏ thoáng qua trong bóng
tối, tiếng cào trên mái, tiếng thì thầm hỏi tên người trong gia đình,
bóng đứng cuối hành lang và những khoảng im lặng bất thường.

### 1.1. Cảm giác cốt lõi

-   Một nơi từng thân thuộc dần trở nên sai lệch.
-   Người chơi luôn cảm thấy có thứ gì đó đang quan sát, nhưng hiếm khi
    nhìn thấy nó.
-   Kinh dị đến từ ký ức, âm thanh, không gian và sự nhận ra, không phụ
    thuộc vào máu me.
-   Người chơi phải lựa chọn giữa việc giữ lại ký ức về người thân và
    việc chấm dứt vòng lặp.

### 1.2. Tagline

> Có những cái tên không nên được gọi. Có những người không nên bị quên.
> Và có những căn nhà không bao giờ biết cách để tang.

### 1.3. Nguyên tắc thiết kế

1.  Ưu tiên bầu không khí và tâm lý hơn gore.
2.  Jumpscare ít nhưng có chủ đích, không dùng để thay thế xây dựng căng
    thẳng.
3.  Căn nhà là nhân vật quan trọng nhất: người chơi phải hiểu được cấu
    trúc của nó.
4.  Các lớp thời gian dùng chung layout nền, thay đổi vật thể, ánh sáng,
    âm thanh và trạng thái nhân vật.
5.  Truyền thuyết dân gian là chất liệu tham khảo, không khẳng định mọi
    chi tiết trong game là tín ngưỡng thống nhất hoặc sự thật lịch sử.
6.  Mọi câu đố phải có manh mối hợp lý trong môi trường.
7.  Không biến game thành combat horror. Trọng tâm là khám phá, quan
    sát, trốn tránh và lựa chọn.

------------------------------------------------------------------------

## 2. Nền tảng truyền thuyết và cách chuyển hóa

### 2.1. Chất liệu dân gian từ tài liệu tham khảo

Tài liệu truyền thuyết đi kèm dự án mô tả Thần Trùng, còn gọi là Thần
Nanh Mỏ Đỏ, là nhóm hung thần liên quan đến linh hồn người chết vào giờ
xấu. Chúng tra tấn linh hồn để buộc khai tên người thân còn sống, từ đó
gắn với quan niệm trùng tang: nhiều người trong cùng gia đình qua đời
liên tiếp trong một khoảng thời gian ngắn.

Hình tượng được nhắc đến gồm quạ mỏ đỏ hoặc bóng đen. Tài liệu cũng gợi
ý các mô típ hồn người chết bị mắc kẹt, ác mộng lặp lại, người sống bị
đánh dấu, vật phẩm gắn với người chết và không gian nhà ống cũ.

### 2.2. Chuyển hóa thành hư cấu trong game

Game sử dụng các yếu tố trên làm nền, sau đó xây dựng một câu chuyện
riêng:

-   Thần Trùng không được giải thích hoàn toàn.
-   Không xác nhận thực thể là một con quái vật có hình dạng cố định.
-   Tiếng hỏi tên là mối đe dọa quan trọng hơn việc nhìn thấy thực thể.
-   Quạ mỏ đỏ là dấu hiệu nhận biết, không phải lúc nào cũng là một con
    quạ vật lý.
-   Những vật phẩm nghi lễ có vai trò trong câu đố và cốt truyện; không
    mô tả chúng như một nghi thức có thật ngoài đời.
-   Người chơi có thể hiểu các hiện tượng theo hướng siêu nhiên, tâm lý
    hoặc cả hai.

**Lưu ý văn hóa:** Giữ thái độ nghiêm túc với chất liệu dân gian. Không
chế giễu tín ngưỡng, không gán các chi tiết sáng tác của game thành quy
tắc dân gian có thật.

------------------------------------------------------------------------

## 3. Cốt truyện tổng thể

### 3.1. Logline

Một thanh niên trở về căn nhà cũ của gia đình để dọn dẹp trước khi bán
nó. Mỗi lần tỉnh giấc, anh lại thấy căn nhà thuộc về một năm khác. Khi
lần theo những cuộn băng, bức ảnh và căn phòng bị khóa, anh phát hiện
gia đình mình từng cố giữ linh hồn một người đã mất bằng cách níu kéo
thời gian. Giờ đây, thứ bị giữ lại không chỉ là người chết, mà còn là
tên của những người đang sống.

### 3.2. Nhân vật chính

**Nguyễn Minh Khang** --- 22 tuổi vào năm 2026 (ngày sinh và các chi
tiết cá nhân có thể thay đổi).

-   Là hậu duệ của gia đình từng sống trong căn nhà.
-   Trở về sau thời gian dài xa cách để thu dọn nhà trước khi quyết định
    bán hoặc bàn giao.
-   Ký ức tuổi thơ rời rạc; có những chuyện được kể lại nhưng bản thân
    không nhớ.
-   Không phải người được chọn hay anh hùng. Anh chỉ muốn biết chuyện gì
    đã xảy ra với mẹ và gia đình.
-   Mục tiêu ban đầu: hoàn thành việc dọn nhà.
-   Mục tiêu thật: xác định ai đang gọi tên mình và vì sao căn nhà không
    thể bước sang ngày mới.

### 3.3. Gia đình và quan hệ nhân vật --- canon đề xuất

Để tránh mâu thuẫn quan hệ trong quá trình viết kịch bản, dùng sơ đồ sau
làm canon tạm thời:

``` text
Nguyễn Văn Thành ── Hạnh
        │
   ┌────┴────┐
  Lan       Minh
   │
 Thu Hà
   │
 Khang (nhân vật chính)
```

-   **Nguyễn Văn Thành:** Người cha, thợ sửa đồng hồ. Ám ảnh với việc
    sửa chữa và giữ cho một chiếc đồng hồ dừng ở thời điểm Minh mất.
-   **Hạnh:** Vợ Thành. Là người cố giữ gia đình bình thường sau biến
    cố.
-   **Lan:** Con gái Thành và Hạnh. Lớn lên, có con gái là Thu Hà.
-   **Minh:** Con trai Thành và Hạnh. Cái chết của Minh là biến cố khởi
    đầu cho bi kịch gia đình.
-   **Thu Hà:** Con gái Lan, mẹ của Khang. Có liên hệ trực tiếp với
    những bí mật trong căn nhà. Cô biến mất khỏi câu chuyện gia đình sau
    lần trở lại căn nhà năm 2007.
-   **Khang:** Con trai Thu Hà, nhân vật người chơi.

Tên, tuổi, ngày mất và nguyên nhân chính xác của từng nhân vật cần được
chốt trong giai đoạn viết kịch bản chi tiết. Không tự ý thay đổi quan hệ
huyết thống khi bổ sung nhật ký hoặc hội thoại.

### 3.4. Bi kịch nền

**Năm 1994:** Minh qua đời trong một biến cố gia đình. Cái chết xảy ra
vào thời điểm bị xem là giờ xấu theo lời đồn trong khu phố. Sau đó, gia
đình liên tiếp gặp những chuyện bất thường. Thành không chấp nhận việc
mất con. Ông giữ căn phòng của Minh gần như nguyên vẹn và dừng một chiếc
đồng hồ ở thời điểm biến cố.

Dần dần, căn nhà có những dấu hiệu không thể giải thích: tiếng bước chân
trong phòng khóa, tiếng gõ từ phía trong tường, tiếng quạ trên mái dù
không thấy con vật, và một giọng nói hỏi tên những người trong gia đình.

**Năm 2007:** Thu Hà quay lại căn nhà cùng đứa con nhỏ là Khang. Cô nghe
thấy tiếng gọi phát ra từ căn phòng cũ của Minh. Cô để lại một cuộn băng
và một lời nhắn cảnh báo không được ngủ trong căn phòng đó. Sau đêm ấy,
Thu Hà biến mất khỏi đời sống gia đình. Việc cô mất tích, rời đi hay bị
giữ lại cần được giữ mơ hồ trong phần lớn game.

**Năm 2015:** Một lớp ký ức méo mó xuất hiện. Nó không nhất thiết là một
mốc sự kiện khách quan; có thể là ký ức bị bóp méo, một lần Khang trở
lại nhà, hoặc một lát cắt thời gian bị Thần Trùng làm sai lệch. Mốc này
dùng để hé lộ những điều nhân vật chính đã quên.

**Năm 2023:** Căn nhà mang dấu hiệu bị bỏ hoang lâu ngày. Một số đồ vật
từ các năm khác xuất hiện lẫn lộn. Đây là lớp thời gian thể hiện sự mục
ruỗng của ký ức và sự suy yếu của vòng lặp.

**Năm 2026:** Khang trở lại căn nhà. Việc ngủ, bước qua một số ngưỡng
hoặc tương tác với đồng hồ khiến anh bị kéo qua các lớp thời gian. Anh
phải tìm hiểu nguyên nhân và quyết định có nên chấm dứt vòng lặp hay
tiếp tục giữ người thân ở lại.

### 3.5. Sự thật trung tâm

Thành đã cố giữ Minh bằng cách bảo tồn căn phòng, chiếc đồng hồ và những
đồ vật cuối cùng của con. Nhưng hành động níu kéo ấy tạo điều kiện cho
một thứ khác bám vào gia đình. Thần Trùng hoặc hiện tượng mà gia đình
gọi là Thần Trùng liên tục tìm cách buộc linh hồn bị mắc kẹt khai tên
người sống.

Gia đình không chỉ bị đe dọa bởi cái chết, mà còn bởi việc tên tuổi và
ký ức của họ bị dùng làm sợi dây nối vòng lặp.

Khang phải hiểu rằng giữ một người trong ký ức không đồng nghĩa với giữ
họ lại trong căn nhà. Để kết thúc, anh phải chấp nhận mất một phần ký ức
của mình.

### 3.6. Mức độ xác nhận sự thật

Không giải thích mọi thứ bằng một đoạn thoại cuối game. Cốt truyện nên
để lại ba cách diễn giải cùng tồn tại:

1.  **Siêu nhiên:** Thần Trùng thực sự đã bám vào gia đình.
2.  **Tâm lý:** Các nhân vật bị sang chấn, ký ức và mặc cảm khiến họ
    nhìn thấy những hiện tượng kỳ dị.
3.  **Mơ hồ:** Có một hiện tượng thật, nhưng con người không thể hiểu
    đầy đủ bản chất của nó.

------------------------------------------------------------------------

## 4. Cấu trúc thời gian

  -----------------------------------------------------------------------
  Lớp thời gian           Vai trò kể chuyện       Đặc điểm môi trường
  ----------------------- ----------------------- -----------------------
  1994                    Nguồn gốc bi kịch       Nhà còn có người ở, đồ
                                                  đạc cũ, ánh sáng vàng,
                                                  sinh hoạt gia đình

  2007                    Bí mật của Thu Hà       Đồ dùng đầu những năm
                                                  2000, băng cassette,
                                                  dấu vết của một đêm bất
                                                  thường

  2015                    Ký ức bị bóp méo        Vật thể sai vị trí, âm
                                                  thanh lặp, chi tiết
                                                  không nhất quán

  2023                    Sự mục ruỗng            Nhà xuống cấp, bụi, ẩm,
                                                  đồ vật bị bỏ lại

  2026                    Hiện tại của Khang      Nhà trống, ánh sáng
                                                  lạnh, đồ đạc đang được
                                                  thu dọn
  -----------------------------------------------------------------------

### 4.1. Quy tắc chuyển thời gian

-   Người chơi không chọn năm bằng menu.
-   Giấc ngủ là cơ chế chuyển thời gian chủ đạo.
-   Một số ngưỡng không gian hoặc tương tác đặc biệt có thể gây chuyển
    lớp thời gian.
-   Không phải mọi lần chuyển đều được báo trước.
-   Căn nhà giữ nguyên layout chính để người chơi học thuộc không gian.
-   Các lớp thời gian thay đổi trạng thái cửa, đồ vật, ánh sáng, âm
    thanh, NPC và vật phẩm tương tác.

### 4.2. Nguyên tắc tránh rối

-   Mỗi lớp thời gian cần có bảng trạng thái riêng.
-   Một vật thể quan trọng phải có vai trò rõ ràng ở từng năm.
-   Không dùng chuyển thời gian chỉ để tạo bất ngờ; mỗi lần chuyển phải
    tiết lộ thông tin hoặc mở một đường đi.
-   Người chơi luôn có một dấu hiệu nhận biết lớp thời gian hiện tại,
    nhưng dấu hiệu đó có thể bị đánh lừa ở một số phân đoạn có chủ đích.

------------------------------------------------------------------------

## 5. Nhân vật và thực thể

### 5.1. Nguyễn Văn Thành

-   Vai trò: nguồn gốc hành động níu giữ thời gian.
-   Nghề nghiệp: thợ sửa đồng hồ.
-   Tính cách: ít nói, thương con, cố kiểm soát những điều không thể
    kiểm soát.
-   Dấu vết: bàn sửa đồng hồ, sổ ghi giờ, dụng cụ, thư chưa gửi.
-   Hình ảnh: không cần biến thành phản diện một chiều. Người chơi nên
    hiểu ông vừa gây ra bi kịch vừa là người đau khổ vì nó.

### 5.2. Hạnh

-   Vai trò: đối trọng cảm xúc với Thành.
-   Muốn gia đình chấp nhận cái chết của Minh và tiếp tục sống.
-   Dấu vết: ảnh gia đình, ghi chú, đồ dùng bếp, lời nhắc trong băng ghi
    âm.
-   Có thể xuất hiện qua hồi ức hoặc âm thanh, không nhất thiết phải có
    nhiều cảnh trực tiếp.

### 5.3. Lan

-   Vai trò: thế hệ chứng kiến hậu quả kéo dài.
-   Là cầu nối giữa gia đình cũ và Thu Hà.
-   Dấu vết: ảnh, giấy tờ, thư và những điều cố tình không kể với con.

### 5.4. Minh

-   Vai trò: trung tâm của biến cố năm 1994.
-   Không nên xuất hiện như một hồn ma tấn công người chơi liên tục.
-   Có thể được thể hiện qua căn phòng, đồ chơi, tiếng bước chân nhỏ,
    giọng nói hoặc bóng dáng thoáng qua.
-   Cần giữ cảm giác Minh là một đứa trẻ từng sống trong căn nhà, không
    chỉ là công cụ hù dọa.

### 5.5. Thu Hà

-   Vai trò: người từng tìm ra một phần sự thật và để lại manh mối.
-   Dấu vết: cassette, thư, ảnh, ghi chú.
-   Sự biến mất của cô là một trong những câu hỏi chính của game.

### 5.6. Thần Trùng

-   Không xuất hiện rõ toàn thân trong phần lớn thời lượng.
-   Dấu hiệu: tiếng cánh đập, lông quạ, mỏ đỏ trong khe cửa, bóng đen
    cuối hành lang, tiếng gọi tên.
-   Không nên cho người chơi đánh bại bằng vũ khí.
-   Áp lực tăng khi người chơi gọi tên người chết, đọc sai manh mối hoặc
    ở quá lâu tại một số khu vực.
-   Cảnh xuất hiện trực tiếp, nếu có, nên rất ngắn và có tính biểu
    tượng.

### 5.7. Bóng người / linh hồn trong nhà

Có thể dùng bóng dáng người thân như những mảnh ký ức, không cần tạo
nhiều loại quái vật. Mỗi lần xuất hiện cần phục vụ một thông tin hoặc
cảm xúc cụ thể.

------------------------------------------------------------------------

## 6. Không gian và bố cục căn nhà

### 6.1. Nguyên tắc kiến trúc

Một căn nhà ống Sài Gòn cũ, hẹp và sâu. Nhà có thể gồm ba tầng và sân
thượng. Tập trung vào hành lang, cầu thang, cửa sắt, gạch bông, giếng
trời, phòng thờ và các góc khuất.

Không gian nên có cảm giác sử dụng thật: đồ đạc tích tụ, dây điện, quạt
cũ, vết ẩm, cửa sổ chớp, nền gạch mòn, đồ gia dụng từ nhiều thập niên.

### 6.2. Khu vực đề xuất

  -----------------------------------------------------------------------
  Khu vực                 Công năng gameplay      Điểm kinh dị
  ----------------------- ----------------------- -----------------------
  Cửa chính / hiên        Điểm vào, khóa cửa,     Tiếng gõ ngoài cửa, khe
                          giới thiệu căn nhà      cửa tối

  Phòng khách             Hub chính, ảnh gia      Ảnh thay đổi theo năm
                          đình, đồng hồ           

  Bếp                     Manh mối đời sống, vật  Nước tự chảy, tiếng bát
                          phẩm                    đĩa

  Cầu thang               Kết nối tầng, chuyển    Tiếng bước chân đi
                          cảnh                    trước người chơi

  Phòng ngủ Khang         Lưu game / ngủ / chuyển Vật thể thay đổi khi
                          thời gian               tỉnh dậy

  Phòng Minh              Khu vực bị khóa, trung  Tiếng gọi, đồ chơi,
                          tâm bí mật              đồng hồ dừng

  Phòng thờ               Câu đố và cao trào cốt  Khói nhang, ảnh thờ,
                          truyện                  bóng phản chiếu

  Kho                     Vật phẩm, tài liệu, đồ  Không gian chật, tiếng
                          cũ                      cào

  Sân thượng              Tầm nhìn ra ngoài, manh Quạ, gió, tiếng gọi từ
                          mối cuối                mái nhà
  -----------------------------------------------------------------------

### 6.3. Sơ đồ logic

``` text
TẦNG TRỆT
[Cửa chính] -> [Phòng khách] -> [Bếp / khu sau]
                    |
                [Cầu thang]

TẦNG 1
[Phòng ngủ Khang] -> [Hành lang] -> [Phòng Minh khóa]
                         |
                     [Phòng tắm]

TẦNG 2
[Phòng thờ] -> [Kho / phòng cũ] -> [Cầu thang lên mái]

SÂN THƯỢNG
[Bồn nước] [Khu phơi đồ] [Góc nhìn mái nhà]
```

Sơ đồ là cấu trúc gameplay, không phải bản vẽ kiến trúc cuối. Có thể
thay đổi số tầng nếu vertical slice cho thấy quy mô quá lớn.

------------------------------------------------------------------------

## 7. Gameplay

### 7.1. Vòng lặp chính

1.  Khám phá một khu vực.
2.  Nhận ra vật thể hoặc chi tiết bất thường.
3.  Thu thập ghi chú, ảnh, băng cassette hoặc vật phẩm.
4.  Giải một câu đố môi trường.
5.  Mở khóa khu vực hoặc thông tin mới.
6.  Chuyển thời gian để kiểm tra sự thay đổi.
7.  Tránh hoặc thoát khỏi sự hiện diện của thực thể.
8.  Đưa ra lựa chọn ảnh hưởng đến ký ức và ending.

### 7.2. Điều khiển

  Phím    Hành động
  ------- ----------------------------------
  WASD    Di chuyển
  Mouse   Nhìn
  E       Tương tác
  Shift   Đi nhanh / chạy ngắn
  Ctrl    Cúi người nếu phân đoạn yêu cầu
  Tab     Nhật ký / manh mối
  Esc     Tạm dừng
  F       Bật/tắt đèn pin nếu được mở khóa

Điều khiển cần remap được trong bản hoàn thiện. Không bắt buộc đưa toàn
bộ hành động vào bản prototype đầu tiên.

### 7.3. Tương tác

-   Raycast từ camera để xác định vật thể có thể tương tác.
-   Hiển thị prompt ngắn, ví dụ: "E --- Xem ảnh".
-   Tương tác với đồ vật có thể mở mô tả, phát âm thanh, thêm manh mối
    hoặc cập nhật trạng thái câu đố.
-   Không biến mọi đồ vật thành vật phẩm nhặt được. Chỉ những đồ vật có
    ý nghĩa mới nên có tương tác.

### 7.4. Hệ thống ký ức

Ký ức là tài nguyên cốt lõi, không phải thanh mana thông thường.

-   Người chơi thu thập các mảnh ký ức qua ảnh, băng, thư và đồ vật.
-   Một số hành động khóa lớp thời gian hoặc hoàn tất nghi thức yêu cầu
    đánh đổi một ký ức.
-   Mất ký ức có thể làm thay đổi lời thoại, ảnh, nhật ký hoặc cách nhân
    vật nhận diện người thân.
-   Không nên phạt người chơi bằng cách xóa tiến trình hoặc làm họ không
    thể hoàn thành game.
-   Các ký ức cần được phân loại: ký ức bắt buộc, ký ức tùy chọn và ký
    ức ảnh hưởng ending.

### 7.5. Hệ thống đe dọa

Không cần AI địch phức tạp ở bản đầu.

-   **Presence:** thực thể được biểu đạt qua âm thanh, bóng và dấu vết.
-   **Attention:** mức độ chú ý của thực thể tăng khi người chơi ở lâu
    tại khu vực nguy hiểm hoặc thực hiện hành động nhạy cảm.
-   **Manifestation:** khi ngưỡng đạt đến, một hiện tượng xảy ra: đèn
    tắt, cửa đóng, bóng xuất hiện, tiếng gọi vang lên.
-   **Escape / Hide:** một số phân đoạn yêu cầu rời khỏi tầm nhìn hoặc
    vào khu vực an toàn.
-   Không để người chơi bị truy đuổi liên tục. Khoảng lặng là một phần
    của nhịp kinh dị.

### 7.6. Câu đố

Mỗi câu đố phải có: - Mục tiêu rõ ràng. - Manh mối nằm trong môi trường
hoặc tài liệu. - Logic có thể suy luận. - Phản hồi khi làm đúng và khi
làm sai. - Không yêu cầu pixel hunting quá mức.

Ví dụ: - Sắp xếp ảnh theo năm để tìm ngày trên mặt sau. - Dùng tiếng
chuông đồng hồ để nhận ra một chuỗi số. - Tìm đúng cuộn cassette dựa
trên lời nhắn. - Đối chiếu vị trí đồ vật giữa hai lớp thời gian. - Khôi
phục một đoạn ghi âm bằng cách tìm các phần băng. - Chọn đúng tên cần
giữ lại hoặc không được gọi.

### 7.7. Vật phẩm

-   Ảnh gia đình.
-   Băng cassette.
-   Sổ sửa đồng hồ.
-   Chìa khóa cũ.
-   Thư chưa gửi.
-   Đồ chơi của Minh.
-   Lược hoặc vật dụng cá nhân có tóc.
-   Hộp nhỏ chứa vật phẩm gắn với người đã mất.
-   Ghi chú về các mốc thời gian.

Các vật phẩm gắn với nghi lễ là yếu tố hư cấu phục vụ gameplay. Tránh mô
tả như hướng dẫn thực hiện nghi lễ ngoài đời.

------------------------------------------------------------------------

## 8. Cấu trúc chương / tiến trình

### Chương 1 --- Căn nhà còn người

-   Khang trở về nhà năm 2026.
-   Giới thiệu điều khiển, phòng khách, cầu thang và phòng ngủ.
-   Người chơi phát hiện đồng hồ dừng.
-   Đêm đầu tiên, Khang ngủ và tỉnh dậy trong lớp thời gian khác.
-   Kết chương bằng âm thanh gọi tên từ phòng Minh.

### Chương 2 --- Người trong ảnh

-   Khám phá lớp 2007.
-   Tìm cassette của Thu Hà.
-   Nhận ra một số ảnh có người bị thay đổi hoặc biến mất.
-   Mở khóa phòng cũ.
-   Lần đầu thấy dấu hiệu quạ mỏ đỏ.

### Chương 3 --- Giờ không có thật

-   Khám phá lớp 2015.
-   Không gian bắt đầu tự mâu thuẫn.
-   Người chơi phải so sánh các phiên bản của cùng một căn phòng.
-   Thực thể bắt đầu phản ứng với hành động của người chơi.
-   Hé lộ việc Thành cố giữ Minh lại.

### Chương 4 --- Căn nhà mục ruỗng

-   Khám phá lớp 2023.
-   Tìm các tài liệu cuối cùng về Thu Hà và Lan.
-   Mở đường đến phòng thờ / sân thượng.
-   Người chơi hiểu cơ chế gọi tên và cái giá của việc giữ ký ức.

### Chương 5 --- Giờ trùng

-   Trở lại lớp 1994 và 2026 đan xen.
-   Hoàn thành câu đố đồng hồ và lựa chọn cuối.
-   Khang quyết định chấm dứt, tiếp tục hoặc phá vỡ vòng lặp theo cách
    khác.
-   Kết thúc theo điều kiện đã đạt.

------------------------------------------------------------------------

## 9. Các kết thúc

### 9.1. Bad Ending --- Người được gọi tên

Điều kiện đề xuất: - Người chơi gọi tên hoặc xác nhận tên người thân
trong tình huống nguy hiểm. - Không tìm đủ manh mối quan trọng. - Thực
hiện lựa chọn cuối theo hướng giữ vòng lặp.

Kết quả: - Khang trở thành người tiếp theo bị giữ lại. - Căn nhà trở về
trạng thái đầu game. - Một chi tiết nhỏ cho thấy đã có người mới bước
vào nhà.

### 9.2. Bittersweet Ending --- Ngày 15 tháng 10

Điều kiện đề xuất: - Hoàn thành câu đố chính. - Chấp nhận đánh đổi một
ký ức quan trọng. - Không tìm đủ toàn bộ ký ức tùy chọn.

Kết quả: - Vòng lặp dừng. - Khang rời khỏi căn nhà nhưng không còn nhớ
rõ khuôn mặt hoặc giọng nói của một người thân. - Một đồ vật bình thường
gợi cảm giác mất mát mà anh không thể gọi tên.

### 9.3. True Ending --- Bữa cơm cuối cùng

Điều kiện đề xuất: - Thu thập đủ các ký ức then chốt. - Tìm được toàn bộ
nội dung cassette. - Hiểu vai trò của Thành, Hạnh, Lan, Minh và Thu
Hà. - Hoàn thành câu đố đồng hồ mà không dùng lựa chọn gọi tên.

Kết quả: - Khang nhận ra không thể cứu người đã mất bằng cách giữ căn
nhà ở một thời điểm. - Anh chấp nhận ký ức đau buồn và kết thúc vòng
lặp. - Cảnh cuối là một bữa cơm gia đình trong ký ức, không khẳng định
ai thực sự trở về. - Căn nhà được để lại trong im lặng, không còn tiếng
gọi.

### 9.4. Secret Ending --- Người chưa từng tồn tại

Điều kiện đề xuất: - Tìm tất cả vật phẩm ẩn và các bất thường ở năm lớp
thời gian. - Phát hiện một chi tiết cho thấy hồ sơ về Minh hoặc Khang
không nhất quán. - Hoàn thành một câu đố tùy chọn liên quan đến ảnh gia
đình và đồng hồ.

Kết quả: - Game hé lộ khả năng một nhân vật đã bị xóa khỏi ký ức tập thể
hoặc câu chuyện gia đình. - Không xác nhận đây là sự thật hay một lớp
đánh lừa cuối cùng. - Ending mở rộng cách hiểu về vòng lặp, không giải
thích toàn bộ bí ẩn.

------------------------------------------------------------------------

## 10. Âm thanh và nhạc

Âm thanh là một trong những hệ thống quan trọng nhất của game.

### 10.1. Âm thanh môi trường

-   Quạt trần cũ.
-   Tiếng xe máy vọng từ ngoài hẻm.
-   Tiếng nước nhỏ giọt.
-   Tiếng cửa sắt rung.
-   Tiếng dép kéo trên nền gạch.
-   Tiếng đồng hồ tích tắc.
-   Tiếng cánh chim trên mái.
-   Tiếng điện rè hoặc bóng đèn chập chờn.
-   Tiếng hàng xóm rất xa, đôi lúc không rõ lời.

### 10.2. Âm thanh theo thời gian

-   1994: âm thanh sinh hoạt gia đình, radio, tiếng bát đĩa, tiếng người
    nói ở phòng khác.
-   2007: TV cũ, cassette, điện thoại đời cũ, âm thanh phố xá.
-   2015: âm thanh lặp hoặc bị lệch nhịp.
-   2023: ít âm thanh người, tiếng nhà xuống cấp, gió và tiếng vật liệu.
-   2026: gần như im lặng, âm thanh môi trường thưa và rõ.

### 10.3. Thiết kế jumpscare

-   Dùng âm thanh định hướng để tạo cảm giác có người ở sau lưng.
-   Không lạm dụng tiếng nổ lớn.
-   Một số cảnh nên không có nhạc, chỉ có room tone.
-   Jumpscare phải có foreshadowing hoặc ý nghĩa kể chuyện.
-   Tránh lặp cùng một âm thanh hù dọa nhiều lần.

### 10.4. Âm nhạc

-   Drone thấp, texture âm thanh, piano hoặc nhạc cụ mộc dùng tiết chế.
-   Không dùng nhạc nền liên tục ở mọi khu vực.
-   Giai điệu gia đình có thể xuất hiện dưới dạng méo tiếng ở các lớp
    thời gian.
-   Nhạc cuối game nên tạo cảm giác giải thoát pha mất mát, không phải
    chiến thắng.

------------------------------------------------------------------------

## 11. Định hướng đồ họa

Chi tiết đầy đủ nằm trong `ART_DIRECTION.md`. Các nguyên tắc cốt lõi:

-   3D góc nhìn thứ nhất, không gian nhà ống Việt Nam có tính hiện thực.
-   Chất lượng hình ảnh ưu tiên ánh sáng, vật liệu và bố cục hơn số
    lượng polygon.
-   Màu sắc đời thường, cũ và hơi bạc; đỏ chỉ là điểm nhấn có ý nghĩa.
-   Mỗi lớp thời gian cần có khác biệt dễ đọc nhưng vẫn nhận ra cùng một
    căn nhà.
-   Dùng asset có tính nhất quán về tỷ lệ, phong cách và chất liệu.
-   Không sử dụng asset AI rời rạc mà không kiểm tra topology, texture,
    scale, pivot và license.

### 11.1. Mục tiêu kỹ thuật đồ họa

-   Mục tiêu ban đầu: desktop browser.
-   Tỷ lệ khung hình: 16:9, hỗ trợ responsive.
-   Mục tiêu hiệu năng: 60 FPS trên máy tầm trung là mục tiêu tối ưu,
    không phải cam kết ở prototype.
-   Ưu tiên baked lighting / lightmap khi phù hợp.
-   Hạn chế realtime shadow lights và post-processing nặng.
-   Dùng texture nén, mô hình GLB/GLTF, LOD khi cần.
-   Tùy chọn chất lượng đồ họa thấp / trung bình / cao.

------------------------------------------------------------------------

## 12. Công nghệ và kiến trúc web

### 12.1. Stack đề xuất

**Frontend game:** - React + Vite. - TypeScript. - Three.js. - React
Three Fiber. - Drei cho các tiện ích scene/camera/loader. - Zustand hoặc
state manager nhẹ cho trạng thái gameplay. - Rapier chỉ khi cần
physics/collision nâng cao. - Web Audio API hoặc thư viện âm thanh phù
hợp cho âm thanh không gian.

**Backend (không bắt buộc ở MVP):** - ASP.NET Core Web API. -
PostgreSQL. - Entity Framework Core. - Axios từ frontend nếu cần gọi
API.

**Lý do:** Game một người chơi có thể chạy hoàn toàn ở frontend và lưu
tiến trình bằng localStorage hoặc IndexedDB. Không cần dựng backend ngay
từ đầu. Chỉ thêm ASP.NET Core và PostgreSQL khi thật sự cần tài khoản,
cloud save, thống kê hoặc nội dung online.

### 12.2. Kiến trúc module

``` text
src/
  app/
    App.tsx
    routes/
  game/
    GameCanvas.tsx
    scene/
      HouseScene.tsx
      HouseLighting.tsx
      CameraRig.tsx
    world/
      HouseLayout.ts
      RoomRegistry.ts
      InteractableRegistry.ts
    systems/
      TimeLayerSystem.ts
      InteractionSystem.ts
      PuzzleSystem.ts
      MemorySystem.ts
      HorrorDirector.ts
      AudioDirector.ts
      SaveSystem.ts
    entities/
      Interactable.tsx
      Door.tsx
      Clock.tsx
      CassettePlayer.tsx
    data/
      timeline/
      puzzles/
      dialogue/
      items/
    ui/
      MainMenu.tsx
      HUD.tsx
      InteractionPrompt.tsx
      Journal.tsx
      Inventory.tsx
      PauseMenu.tsx
      SettingsMenu.tsx
  assets/
    models/
    textures/
    audio/
    fonts/
```

### 12.3. Nguyên tắc kiến trúc

-   Tách dữ liệu câu chuyện khỏi component React.
-   Trạng thái năm hiện tại phải là một nguồn dữ liệu thống nhất.
-   Vật thể có thể khai báo trạng thái khác nhau theo năm.
-   Không tạo năm scene độc lập nếu chỉ cần thay đổi trạng thái object.
-   Tách input, camera, interaction, puzzle, save và audio thành module.
-   Không viết toàn bộ game trong một component lớn.
-   Lưu phiên bản save để sau này thay đổi schema không làm hỏng save
    cũ.

### 12.4. Mô hình dữ liệu lớp thời gian

Ví dụ minh họa:

``` ts
type TimeLayer = 1994 | 2007 | 2015 | 2023 | 2026;

type WorldObjectState = {
  visible: boolean;
  locked?: boolean;
  model?: string;
  materialSet?: string;
  interactionId?: string;
};

type TimelineObject = {
  id: string;
  states: Partial<Record<TimeLayer, WorldObjectState>>;
};
```

Một chiếc cửa, chiếc đồng hồ hoặc bức ảnh có thể tồn tại ở nhiều năm
nhưng mang trạng thái khác nhau.

------------------------------------------------------------------------

## 13. Phạm vi sản phẩm

### 13.1. Quy mô mục tiêu

-   Thời lượng hoàn thành: khoảng 3--5 giờ.
-   Một căn nhà chính, nhiều lớp thời gian.
-   5 lớp thời gian.
-   Khoảng 8--12 câu đố.
-   Khoảng 15--20 tài liệu / vật phẩm kể chuyện.
-   5 nhân vật gia đình chính.
-   1 thực thể đe dọa trung tâm.
-   3 ending chính và 1 secret ending.

Đây là mục tiêu sản phẩm hoàn chỉnh, không phải yêu cầu phải làm hết
trước khi có bản chơi thử.

### 13.2. MVP / Vertical Slice

Bản chơi thử đầu tiên chỉ cần:

-   Một khu vực: phòng khách nối với hành lang.
-   Một camera first-person.
-   WASD + mouse.
-   Collision cơ bản.
-   Một vật thể tương tác bằng E.
-   Một chiếc đồng hồ.
-   Hai trạng thái thời gian: 2026 và 1994.
-   Một câu đố ngắn.
-   Một sự kiện kinh dị bằng âm thanh và bóng.
-   Một màn hình menu đơn giản.
-   Lưu trạng thái cơ bản.

**Mục tiêu:** Chứng minh cảm giác di chuyển, tương tác, chuyển thời gian
và bầu không khí hoạt động trước khi xây toàn bộ căn nhà.

------------------------------------------------------------------------

## 14. Lộ trình phát triển

### Phase 0 --- Pre-production

-   [ ] Chốt tên dự án và tên nhân vật.
-   [ ] Chốt sơ đồ gia đình.
-   [ ] Chốt canon của biến cố năm 1994.
-   [ ] Viết timeline chi tiết cho 5 lớp thời gian.
-   [ ] Vẽ sơ đồ căn nhà.
-   [ ] Lập danh sách câu đố và vật phẩm.
-   [ ] Chốt art direction.
-   [ ] Tạo repository và cấu trúc thư mục.

**Đầu ra:** GDD này, ART_DIRECTION.md, sơ đồ nhà, danh sách asset và
timeline.

### Phase 1 --- Technical prototype

-   [ ] Tạo React + Vite + TypeScript.
-   [ ] Cài Three.js / React Three Fiber / Drei.
-   [ ] Tạo scene và camera first-person.
-   [ ] Thêm WASD + mouse look.
-   [ ] Thêm collision cơ bản.
-   [ ] Thêm raycast interaction.
-   [ ] Import một model GLB.
-   [ ] Thêm âm thanh môi trường.
-   [ ] Chạy thử trên browser desktop.

**Điều kiện hoàn thành:** Người chơi đi được trong một căn phòng, nhìn
quanh, tương tác một đồ vật và nghe âm thanh định hướng.

### Phase 2 --- Vertical slice

-   [ ] Dựng phòng khách và hành lang.
-   [ ] Tạo đồng hồ có thể tương tác.
-   [ ] Tạo hai time layer 2026 / 1994.
-   [ ] Thay đổi ánh sáng, vật liệu, đồ vật theo năm.
-   [ ] Thêm một câu đố.
-   [ ] Thêm một sự kiện kinh dị.
-   [ ] Thêm UI prompt và pause.
-   [ ] Kiểm tra hiệu năng.

**Điều kiện hoàn thành:** Có 5--10 phút gameplay liền mạch, thể hiện
được bản sắc của game.

### Phase 3 --- House production

-   [ ] Hoàn thiện layout căn nhà.
-   [ ] Dựng các phòng chính.
-   [ ] Tạo bộ asset dùng chung.
-   [ ] Thiết lập trạng thái từng phòng theo thời gian.
-   [ ] Thêm cửa, khóa và hệ thống điều hướng.
-   [ ] Tối ưu model, texture và ánh sáng.

### Phase 4 --- Story & puzzle production

-   [ ] Viết hội thoại và ghi chú.
-   [ ] Thu âm / tạo voice và audio log.
-   [ ] Thêm cassette player.
-   [ ] Thêm inventory và journal.
-   [ ] Thêm 8--12 câu đố.
-   [ ] Thêm hệ thống ký ức.
-   [ ] Thêm điều kiện ending.

### Phase 5 --- Horror & polish

-   [ ] Thêm HorrorDirector.
-   [ ] Thêm các dấu hiệu hiện diện của Thần Trùng.
-   [ ] Thêm các phân đoạn trốn tránh.
-   [ ] Cân chỉnh âm thanh.
-   [ ] Cân chỉnh nhịp độ.
-   [ ] Thêm accessibility: độ nhạy chuột, âm lượng, chất lượng đồ họa.
-   [ ] Kiểm tra jumpscare và cảnh nhạy cảm.

### Phase 6 --- Release

-   [ ] Kiểm thử nhiều trình duyệt desktop.
-   [ ] Kiểm thử save/load.
-   [ ] Kiểm tra lỗi tải asset.
-   [ ] Tối ưu kích thước build.
-   [ ] Viết hướng dẫn điều khiển.
-   [ ] Deploy bản web.
-   [ ] Thu thập phản hồi và sửa lỗi.

------------------------------------------------------------------------

## 15. Quản lý asset

### 15.1. Nhóm asset

-   Environment: tường, sàn, trần, cửa, cầu thang, mái nhà.
-   Furniture: bàn ghế, tủ, giường, bàn thờ, kệ.
-   Props: đồng hồ, ảnh, cassette, đồ chơi, quạt, TV, đồ gia dụng.
-   Materials: gạch bông, gỗ cũ, sơn tường, kim loại, kính, vải.
-   Lighting: bóng đèn, đèn tuýp, ánh sáng ngoài cửa.
-   Audio: ambience, footsteps, foley, stingers, voice.
-   UI: icon, font, menu, journal.

### 15.2. Quy tắc asset

-   Mọi asset phải có nguồn và giấy phép sử dụng rõ ràng.
-   Ưu tiên một phong cách nhất quán hơn nhiều model đẹp nhưng lệch
    nhau.
-   Model AI phải được kiểm tra topology, UV, texture, scale, pivot và
    lỗi mesh.
-   Dùng texture atlas hoặc texture reuse khi phù hợp.
-   Dùng tên file có quy ước, ví dụ `env_wall_plaster_old_01.glb`.
-   Không commit file nguồn cực lớn nếu repository không cần; cân nhắc
    Git LFS cho asset nặng.

------------------------------------------------------------------------

## 16. Hiệu năng và tương thích

Mục tiêu đầu tiên là desktop browser hiện đại. Không cam kết chạy tốt
trên mọi điện thoại.

Checklist: - Giới hạn số lượng realtime shadow lights. - Dùng baked
lighting cho phần lớn không gian tĩnh. - Nén texture và model. - Dùng
lazy loading theo khu vực. - Không tải toàn bộ audio và model cùng lúc
nếu không cần. - Giới hạn post-processing. - Có tùy chọn giảm render
resolution. - Kiểm tra memory leak khi đổi time layer. - Có fallback nếu
WebGL không khả dụng. - Hiển thị loading progress.

------------------------------------------------------------------------

## 17. Rủi ro và cách tránh

  -----------------------------------------------------------------------
  Rủi ro                              Cách xử lý
  ----------------------------------- -----------------------------------
  Phạm vi quá lớn                     Chỉ làm vertical slice trước

  AI tạo asset thiếu nhất quán        Dùng art bible, reference sheet và
                                      kiểm duyệt asset

  Năm lớp thời gian quá tốn công      Dùng một layout nền và state theo
                                      timeline

  Cốt truyện khó hiểu                 Dùng timeline, sơ đồ gia đình và
                                      kiểm tra logic liên tục

  Jumpscare bị lạm dụng               Dùng âm thanh và anticipation, giới
                                      hạn cảnh hù

  Web 3D nặng                         Baked lighting, nén asset, lazy
                                      loading

  Câu đố thiếu logic                  Playtest và đảm bảo có manh mối

  Dùng truyền thuyết sai lệch         Phân biệt rõ chất liệu dân gian và
                                      sáng tác hư cấu

  Save lỗi sau cập nhật               Có version cho save data

  Asset có vấn đề bản quyền           Ghi nguồn và license cho từng asset
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 18. Tiêu chí hoàn thành

Game có thể xem là đạt bản phát hành đầu tiên khi:

-   Người chơi hoàn thành được toàn bộ tuyến truyện chính.
-   Các lớp thời gian dễ phân biệt nhưng vẫn nhận ra cùng một căn nhà.
-   Không có softlock ở các câu đố chính.
-   Các ending hoạt động theo điều kiện rõ ràng.
-   Save/load ổn định.
-   Không có lỗi nghiêm trọng làm kẹt camera hoặc mất điều khiển.
-   Hiệu năng chấp nhận được trên cấu hình mục tiêu.
-   Âm thanh, ánh sáng và nhịp độ tạo được cảm giác kinh dị mà không cần
    lạm dụng jumpscare.

------------------------------------------------------------------------

## 19. Quy tắc làm việc với AI coding agent

Khi đưa tài liệu này và `SKILL.md` cho AI coding agent:

1.  Đọc toàn bộ `SKILL.md`, `PLAN.md` và `ART_DIRECTION.md` trước khi
    sửa code.
2.  Không tự ý thay đổi cốt truyện, tên nhân vật, sơ đồ gia đình hoặc
    timeline khi chưa cập nhật tài liệu.
3.  Không tạo toàn bộ game trong một lần. Chia thành task nhỏ, có thể
    chạy và kiểm tra.
4.  Trước mỗi task, nêu file sẽ tạo/sửa và mục tiêu cụ thể.
5.  Ưu tiên hoàn thiện vertical slice trước khi mở rộng.
6.  Không dùng placeholder vô hạn. Placeholder phải có kế hoạch thay
    thế.
7.  Không tải asset ngẫu nhiên từ internet khi chưa xác minh license.
8.  Sau mỗi thay đổi, chạy build / typecheck và sửa lỗi.
9.  Không thêm backend, authentication hoặc database nếu task hiện tại
    không cần.
10. Giữ code modular, dữ liệu game tách khỏi UI và render layer.
11. Khi có mâu thuẫn giữa code và tài liệu, báo rõ và đề xuất cách sửa;
    không âm thầm đổi canon.
12. Mỗi task phải kết thúc bằng: thay đổi đã làm, cách chạy, cách kiểm
    thử và việc còn thiếu.

### Prompt khởi động dự án gợi ý

``` text
Đọc kỹ SKILL.md, PLAN.md và ART_DIRECTION.md trong repository.
Đây là dự án game kinh dị tâm lý 3D chạy trên web, tên Giờ Trùng.
Không tạo toàn bộ game ngay lập tức.

Hãy bắt đầu bằng Phase 1 — Technical prototype:
- Kiểm tra repository hiện tại.
- Nếu chưa có app, tạo React + Vite + TypeScript.
- Thiết lập Three.js / React Three Fiber / Drei.
- Tạo một scene 3D tối giản có camera first-person.
- Thêm WASD + mouse look, collision cơ bản và raycast interaction.
- Tạo một căn phòng prototype với một chiếc đồng hồ có thể tương tác bằng E.
- Giữ code chia module, không nhồi mọi thứ vào App.tsx.
- Chưa cần backend ASP.NET Core hoặc PostgreSQL.
- Chưa cần tạo toàn bộ nhà hay toàn bộ cốt truyện.

Sau khi hoàn thành, chạy build/typecheck, báo rõ file đã tạo/sửa và cách chạy local.
Không tự ý thay đổi nội dung canon trong PLAN.md.
```

------------------------------------------------------------------------

## 20. Các quyết định còn mở

Các mục dưới đây chưa nên coi là canon cuối cùng:

-   Tên chính thức của game: Giờ Trùng hay Nhà Số 0.
-   Tên tiếng Anh.
-   Địa chỉ và khu vực cụ thể của căn nhà trong Sài Gòn.
-   Ngày/tháng chính xác của biến cố năm 1994.
-   Nguyên nhân chính xác Minh qua đời.
-   Số phận thật sự của Thu Hà.
-   Vai trò chính xác của Lan và Hạnh trong biến cố.
-   Bản chất của lớp thời gian 2015.
-   Có nên để Khang biết ngay từ đầu mình từng đến căn nhà năm 2007 hay
    không.
-   Có cần voice acting đầy đủ hay chỉ voice log chọn lọc.

**Quy tắc:** Khi chốt một mục, cập nhật tài liệu này trước khi yêu cầu
AI sinh thêm nội dung liên quan.
