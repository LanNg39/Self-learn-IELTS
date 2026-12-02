/* Sinh tự động từ sổ ôn IELTS Writing 30 ngày + đề bổ sung. Đề theo dạng thi thật, không phải đề chính thức. */
window.WRITING = {
"types": {
"opinion": "Opinion (Agree/Disagree)",
"discussion": "Discuss both views",
"advdis": "Advantages & Disadvantages",
"outweigh": "Advantages outweigh?",
"causesol": "Causes/Problems + Solutions",
"causeeff": "Causes + Effects",
"twopart": "Two-part question",
"posneg": "Positive or Negative",
"hybrid": "Hybrid"
},
"frames": {
"opinion": {
"name": "Opinion (Agree/Disagree)",
"detect": "agree or disagree, to what extent",
"body1": "Lý do 1 hoặc phần bạn đồng ý",
"body2": "Lý do 2 hoặc phần bạn không đồng ý",
"must": "Lập trường rõ ở cả intro và kết",
"mustnot": "Không bàn hai view ngang nhau",
"thesis": "I agree with this view to some extent. While [PHẦN ĐÚNG] is true in certain situations, I believe [GIỚI HẠN] because [LÝ DO].",
"conclusion": "In conclusion, I partly agree with [CLAIM]. It is reasonable when [CONDITION], but it should not ignore [OTHER FACTOR].",
"m1": "CBA, Extreme Test",
"m2": "CBA, Concession-Rebuttal"
},
"discussion": {
"name": "Discuss both views",
"detect": "discuss both views and give your opinion",
"body1": "View bạn ít đồng ý hơn",
"body2": "View bạn đồng ý hơn, kèm opinion",
"must": "Đủ hai view và opinion",
"mustnot": "Không thêm solutions",
"thesis": "While [A] has some merit, I believe [B] is more convincing because [REASON].",
"conclusion": "In conclusion, although [A] can be reasonable in some situations, I believe [B] is the better approach because [REASON].",
"m1": "TCA, Concession-Rebuttal",
"m2": "TCA, Individual vs Society"
},
"advdis": {
"name": "Advantages & Disadvantages",
"detect": "advantages and disadvantages, benefits and drawbacks",
"body1": "Advantage chính",
"body2": "Disadvantage chính",
"must": "Đủ hai bên",
"mustnot": "Không chốt outweigh, không thêm giải pháp",
"thesis": "This development offers several benefits, especially [ADV], but it also creates problems such as [DISADV].",
"conclusion": "In conclusion, [TREND] can [ADV], but it may also [DISADV]. Its overall value depends on how carefully it is used or managed.",
"m1": "CTA",
"m2": "CTA, Group Comparison"
},
"outweigh": {
"name": "Advantages outweigh?",
"detect": "do the advantages outweigh the disadvantages",
"body1": "Công nhận bên yếu hơn, kèm cách giảm nhẹ",
"body2": "Bên mạnh hơn",
"must": "Chốt rõ bên nào nặng hơn",
"mustnot": "Không kết lơ lửng ở mức cả hai",
"thesis": "Although [DISADV] is a real concern, I believe the advantages outweigh the disadvantages because [ADV1] and [ADV2].",
"conclusion": "In conclusion, although [TREND] may cause [DISADV], I believe its advantages outweigh its disadvantages because [ADV1] and [ADV2].",
"m1": "Concession-Rebuttal",
"m2": "TCA, Group Comparison"
},
"causesol": {
"name": "Causes/Problems + Solutions",
"detect": "what are the causes (problems), what can be done",
"body1": "Causes hoặc problems, đúng theo chữ trong đề",
"body2": "Solutions: ai làm, làm gì, vì sao hiệu quả",
"must": "Mỗi giải pháp nối về một nguyên nhân",
"mustnot": "Không nêu opinion, không viết dài về hậu quả",
"thesis": "This is mainly caused by [C1] and [C2], but it can be reduced if [S1] and [S2] are introduced.",
"conclusion": "In conclusion, [PROBLEM] is mainly the result of [C1] and [C2]. To deal with it, [ACTOR] should [S1] and [S2].",
"m1": "CTA, Causal Chain",
"m2": "Problem-Solution Matching"
},
"causeeff": {
"name": "Causes + Effects",
"detect": "why does this happen, what are the consequences",
"body1": "Reasons",
"body2": "Consequences",
"must": "Đủ cả hai",
"mustnot": "Không tự thêm solutions",
"thesis": "There are several reasons why [SITUATION], especially [R1] and [R2]. This can lead to [E1] and [E2].",
"conclusion": "In conclusion, [SITUATION] is mainly caused by [R1] and [R2]. Its main consequences are [E1] and [E2].",
"m1": "TCA, Causal Chain",
"m2": "Causal Chain, Group Comparison"
},
"twopart": {
"name": "Two-part question",
"detect": "hai câu hỏi trực tiếp",
"body1": "Trả lời câu hỏi 1",
"body2": "Trả lời câu hỏi 2",
"must": "Trả lời cả hai theo đúng thứ tự",
"mustnot": "Không dồn hết vào câu hỏi 1",
"thesis": "In my view, [ANSWER Q1], and [ANSWER Q2].",
"conclusion": "In conclusion, [ANSWER Q1]. At the same time, [ANSWER Q2] should be achieved through [METHOD 1] and [METHOD 2].",
"m1": "CBA",
"m2": "Problem-Solution Matching"
},
"posneg": {
"name": "Positive or Negative",
"detect": "positive or negative development",
"body1": "Lợi ích hoặc tác hại 1",
"body2": "Lợi ích hoặc tác hại 2, kèm đánh giá",
"must": "Chốt overall positive hoặc negative",
"mustnot": "Không dừng ở both positive and negative",
"thesis": "Although [MINOR DRAWBACK] may occur, I believe this is a largely positive development because [B1] and [B2].",
"conclusion": "In conclusion, I consider [TREND] to be a positive (negative) development overall, mainly because [B1] and [B2].",
"m1": "TCA, CTA",
"m2": "CBA, Concession-Rebuttal"
},
"hybrid": {
"name": "Hybrid",
"detect": "hai yêu cầu kết hợp (Why + Positive/Negative, Why + Outweigh)",
"body1": "Việc 1 (thường là Why)",
"body2": "Việc 2 (đánh giá, chốt)",
"must": "Intro chạm cả hai việc",
"mustnot": "Không trộn hai việc vào một đoạn",
"thesis": "This is mainly because [R1] and [R2], and I believe it is a [largely positive / mostly negative] development because [R3].",
"conclusion": "In conclusion, [SUMMARY OF TASK 1]. Overall, [SUMMARY OF TASK 2 / OPINION].",
"m1": "TCA cho phần Why",
"m2": "CBA hoặc Concession-Rebuttal cho phần đánh giá"
}
},
"families": [
{
"name": "1. Ý kiến",
"labels": "To what extent do you agree or disagree; Do you agree or disagree; Opinion",
"detect": "Có một nhận định (Some people say that...) và hỏi đồng ý bao nhiêu.",
"frame": "Intro: paraphrase + lập trường có lý do. Body 1: phần đúng hoặc phần đồng ý. Body 2: giới hạn hoặc phần còn lại. Kết bài nhắc lại lập trường.",
"diff": "Chỉ khác ở lập trường: đồng ý, không đồng ý, hoặc một phần. Hướng một phần (partly agree) dễ triển khai nhất."
},
{
"name": "2. Hai quan điểm",
"labels": "Discuss both views and give your opinion; Discuss both sides",
"detect": "Some people think A. Others think B.",
"frame": "Body 1: view bạn ít đồng ý. Body 2: view bạn đồng ý. Thesis ở intro nói rõ bên nào bạn chọn.",
"diff": "Có hay không có opinion: nếu đề có give your opinion thì bắt buộc nêu. Nếu không, vẫn nên có lập trường nhẹ."
},
{
"name": "3. Lợi và hại",
"labels": "Advantages and disadvantages; Do the advantages outweigh the disadvantages; Positive or negative development; Pros and cons",
"detect": "Hỏi lợi và hại, hoặc hỏi đây là tích cực hay tiêu cực.",
"frame": "Body 1: mặt chiếm ưu thế (hoặc lợi). Body 2: mặt còn lại. Kết bài.",
"diff": "Adv/Disadv thuần: không cần chốt bên nào. Outweigh và Positive/Negative: bắt buộc chốt bên nặng hơn."
},
{
"name": "4. Vấn đề",
"labels": "Causes, problems, solutions, effects, measures; Why is this the case; What can be done",
"detect": "Hỏi nguyên nhân, hệ quả hoặc giải pháp của một hiện tượng.",
"frame": "Body 1 trả lời câu hỏi 1 (causes). Body 2 trả lời câu hỏi 2 (solutions hoặc effects). Mỗi giải pháp nối về một nguyên nhân.",
"diff": "Chỉ khác ở nhãn của câu hỏi 1 và 2. Không viết opinion, không thêm phần đề không hỏi."
},
{
"name": "5. Hai câu hỏi",
"labels": "Two-part question; Why + positive or negative; reasons + opinion",
"detect": "Hai câu hỏi đứng cạnh nhau, câu 2 thường là Is this a positive or negative development.",
"frame": "Body 1 trả lời câu 1. Body 2 trả lời câu 2 (và chốt rõ).",
"diff": "Trả lời đúng thứ tự câu hỏi. Mỗi câu hỏi một Body."
},
{
"name": "6. Hybrid",
"labels": "Một đề gồm nhiều câu hỏi thuộc các họ khác",
"detect": "Có từ 3 câu hỏi trở lên hoặc hai đề gộp lại.",
"frame": "Tách đề thành các việc cần làm. Mỗi việc một Body hoặc nửa Body.",
"diff": "Dùng bảng việc cần làm: liệt kê từng câu hỏi trước khi viết."
}
],
"t2": [
{
"type": "opinion",
"topic": "Giáo dục",
"q": "Schools should stop teaching with books and instead use films, TV, computers and video games. To what extent do you agree or disagree?",
"hint": "Không đồng ý hoàn toàn. B1: phương tiện nghe nhìn tăng hứng thú. B2: sách rèn tập trung và đọc sâu, thiết bị gây xao nhãng.",
"methods": "CBA, Concession-Rebuttal",
"src": "sổ ôn",
"id": "T2-001"
},
{
"type": "opinion",
"topic": "Chính phủ và chi tiêu công",
"q": "Some people say that the government should prioritise healthcare rather than other sectors. To what extent do you agree or disagree?",
"hint": "Đồng ý một phần. B1: sức khỏe là nền tảng của lao động. B2: giáo dục và hạ tầng cũng cần để hệ thống y tế bền vững.",
"methods": "CBA, Extreme Test",
"src": "sổ ôn",
"id": "T2-002"
},
{
"type": "opinion",
"topic": "Đô thị, nhà ở và giao thông",
"q": "Some people believe that housing is a basic human right for all people and the government should provide free houses for everyone. To what extent do you agree or disagree?",
"hint": "Đồng ý một phần. B1: nhà ở là nhu cầu cơ bản, nhóm yếu thế cần hỗ trợ. B2: miễn phí cho tất cả quá tốn ngân sách và gây lệ thuộc.",
"methods": "Extreme Test, Concession-Rebuttal",
"src": "sổ ôn",
"id": "T2-003"
},
{
"type": "opinion",
"topic": "Văn hóa, nghệ thuật, ngôn ngữ và toàn cầu hóa",
"q": "Some people claim that public museums and art galleries will not be needed because people can see historical objects and works of art by using a computer. Do you agree or disagree?",
"hint": "Không đồng ý. B1: trải nghiệm trực tiếp không thể thay thế. B2: bảo tàng bảo tồn hiện vật và là nơi học tập cộng đồng.",
"methods": "CBA, Individual vs Society",
"src": "sổ ôn",
"id": "T2-004"
},
{
"type": "opinion",
"topic": "Công nghệ và khoa học",
"q": "Some people think the increasing use of technology in the workplace is good for young people's prospects of gaining a job and harder for old people. To what extent do you agree or disagree?",
"hint": "Đồng ý một phần. B1: người trẻ có kỹ năng số, dễ vào làm. B2: người già cũng học được và có kinh nghiệm.",
"methods": "TCA, CBA",
"src": "sổ ôn",
"id": "T2-005"
},
{
"type": "opinion",
"topic": "Môi trường và động vật",
"q": "Some people think that companies and individuals should pay to clear up the pollution they produced and that the government should not pay for it. To what extent do you agree or disagree?",
"hint": "Đồng ý. B1: nguyên tắc người gây ô nhiễm trả tiền. B2: chính phủ giữ vai trò giám sát, không dùng tiền thuế của người dân.",
"methods": "Causal Chain, CBA",
"src": "sổ ôn",
"id": "T2-006"
},
{
"type": "opinion",
"topic": "Truyền thông và quảng cáo",
"q": "The tendency that news reports in media focus on problems and emergencies rather than on positive developments is harmful for individuals and the society. To what extent do you agree or disagree?",
"hint": "Đồng ý. B1: cá nhân lo âu và nhìn đời tiêu cực. B2: xã hội mất niềm tin và ít chú ý tiến bộ.",
"methods": "Causal Chain, Individual vs Society",
"src": "sổ ôn",
"id": "T2-007"
},
{
"type": "opinion",
"topic": "Du lịch, nhập cư và di chuyển",
"q": "Some people believe that tourism brings more harm than benefit to local communities. To what extent do you agree or disagree?",
"hint": "Đồng ý một phần. B1: quá tải, giá cả tăng, mất bản sắc. B2: tạo việc làm và thu nhập nếu được quản lý.",
"methods": "CTA, CBA",
"src": "sổ ôn",
"id": "T2-008"
},
{
"type": "opinion",
"topic": "Văn hóa, nghệ thuật, ngôn ngữ và toàn cầu hóa",
"q": "English is becoming the global language, so other languages will disappear. To what extent do you agree or disagree?",
"hint": "Đồng ý một phần. B1: ngôn ngữ nhỏ bị bỏ vì kinh tế. B2: nhiều ngôn ngữ vẫn được bảo tồn nhờ giáo dục và công nghệ.",
"methods": "TCA, CBA",
"src": "sổ ôn",
"id": "T2-009"
},
{
"type": "discussion",
"topic": "Văn hóa, nghệ thuật, ngôn ngữ và toàn cầu hóa",
"q": "Some people say that the increasing business and cultural contact between countries has positive effects. Others say it would lead to the loss of national identities. Discuss both views and give your opinion.",
"hint": "Ý kiến: tích cực nhiều hơn. B1 (view còn lại): bản sắc mai một do văn hóa ngoại nhập. B2: giao lưu mở rộng hiểu biết và kinh tế.",
"methods": "TCA, Concession-Rebuttal",
"src": "sổ ôn",
"id": "T2-010"
},
{
"type": "discussion",
"topic": "Giáo dục",
"q": "Some people believe that parents should teach children how to recycle materials and avoid waste, while others think that schools should take on this responsibility. Discuss both views and give your opinion.",
"hint": "Ý kiến: cả hai nhưng trường đóng vai trò chính. B1: cha mẹ dạy từ thói quen hằng ngày. B2: trường dạy có hệ thống và đồng đều.",
"methods": "Individual vs Society",
"src": "sổ ôn",
"id": "T2-011"
},
{
"type": "discussion",
"topic": "Việc làm và kinh doanh",
"q": "Some people think that when recruiting, companies should aim to take on people who are innovative and able to work independently while others consider they should recruit people who are able to work in a team and follow instructions. Discuss both views and give your opinion.",
"hint": "Ý kiến: cần cân bằng, ưu tiên làm việc nhóm. B1: người sáng tạo độc lập thúc đẩy đổi mới. B2: người làm nhóm giữ cấu trúc và hiệu quả.",
"methods": "CTA, CBA",
"src": "sổ ôn",
"id": "T2-012"
},
{
"type": "discussion",
"topic": "Đô thị, nhà ở và giao thông",
"q": "Some people believe that governments should spend money on building train and subway lines to reduce traffic congestion. Others think that building more and wider roads is the better way to reduce traffic congestion. Discuss both views and give your opinion.",
"hint": "Ý kiến: ủng hộ tàu điện. B1 (view còn lại): đường mở rộng linh hoạt cho vùng thiếu tàu. B2: tàu chở số lượng lớn, giảm ô nhiễm.",
"methods": "TCA (ngắn hạn và dài hạn), Group Comparison",
"src": "sổ ôn",
"id": "T2-013"
},
{
"type": "discussion",
"topic": "Sức khỏe, ăn uống và thể thao",
"q": "Healthcare costs are increasing, and many governments are finding it difficult to balance the healthcare budget. Should citizens be responsible for their own health with private health insurance, or should the government provide healthcare for all? Discuss both views and give your opinion.",
"hint": "Ý kiến: chính phủ lo y tế cơ bản, cá nhân lo phần thêm. B1: bảo hiểm tư giúp giảm tải. B2: y tế công đảm bảo công bằng.",
"methods": "Individual vs Society, Group Comparison",
"src": "sổ ôn",
"id": "T2-014"
},
{
"type": "discussion",
"topic": "Công nghệ và khoa học",
"q": "Some people believe that modern technology is making people more sociable, while others think it is making them less sociable. Discuss both views and give your own opinion.",
"hint": "Ý kiến: ít giao tiếp trực tiếp hơn. B1: kết nối nhanh qua mạng. B2: thay thế gặp mặt, cô lập.",
"methods": "TCA, Quality over Quantity",
"src": "sổ ôn",
"id": "T2-015"
},
{
"type": "discussion",
"topic": "Du lịch, nhập cư và di chuyển",
"q": "Some people think that skilled workers who leave their country to work abroad harm their home country. Others think they bring benefits. Discuss both views and give your opinion.",
"hint": "Ý kiến: lợi và hại cân bằng, tùy chính sách. B1: chảy máu chất xám làm yếu nước gốc. B2: kiều hối, kỹ năng mang về.",
"methods": "TCA, Group Comparison",
"src": "sổ ôn",
"id": "T2-016"
},
{
"type": "discussion",
"topic": "Môi trường và động vật",
"q": "Some people think that zoos are cruel and should be closed, while others think they are needed for conservation. Discuss both views and give your opinion.",
"hint": "Ý kiến: vườn thú có ích nếu đảm bảo phúc lợi. B1: giam cầm gây hại cho động vật. B2: bảo tồn loài nguy cấp và giáo dục.",
"methods": "CBA, Concession-Rebuttal",
"src": "sổ ôn",
"id": "T2-017"
},
{
"type": "discussion",
"topic": "Công nghệ và khoa học",
"q": "Some people believe that governments should spend money on space exploration. Others think the money should be used to solve problems on Earth. Discuss both views and give your opinion.",
"hint": "Ý kiến: ưu tiên vấn đề trên Trái Đất. B1: nghiên cứu vũ trụ mang lại công nghệ mới. B2: đói nghèo và y tế cấp thiết hơn.",
"methods": "Extreme Test, CBA",
"src": "sổ ôn",
"id": "T2-018"
},
{
"type": "outweigh",
"topic": "Đô thị, nhà ở và giao thông",
"q": "In some cities, public parks and open spaces are changed into gardens where local residents can grow their fruit and vegetables. Do you think the benefits outweigh the disadvantages?",
"hint": "Lợi hơn hại. Lợi: thực phẩm sạch, gắn kết cộng đồng. Hại: mất không gian giải trí chung, chăm sóc cần chi phí.",
"methods": "CTA, Concession-Rebuttal",
"src": "sổ ôn",
"id": "T2-019"
},
{
"type": "outweigh",
"topic": "Giáo dục",
"q": "In some countries, there has been an increase in the number of parents who educate their children themselves at home instead of sending them to school. Do you think the advantages of this outweigh the disadvantages?",
"hint": "Hại hơn lợi. Lợi: chương trình riêng, học theo tốc độ. Hại: thiếu giao tiếp xã hội, phụ huynh thiếu chuyên môn.",
"methods": "CTA, Individual vs Society",
"src": "sổ ôn",
"id": "T2-020"
},
{
"type": "outweigh",
"topic": "Truyền thông và quảng cáo",
"q": "In the past, people stored knowledge in books. Nowadays, people store knowledge on the Internet. Do you think the advantages of this development outweigh the disadvantages?",
"hint": "Lợi hơn hại. Lợi: truy cập nhanh, miễn phí. Hại: thông tin sai, mất thói quen đọc sâu.",
"methods": "TCA, CTA",
"src": "sổ ôn",
"id": "T2-021"
},
{
"type": "outweigh",
"topic": "Việc làm và kinh doanh",
"q": "In many countries, women are allowed to have maternity leave from their jobs during the first months after the birth of their baby. Do the advantages of this outweigh the disadvantages?",
"hint": "Lợi hơn hại. Lợi: mẹ và bé khỏe, mẹ quay lại làm việc. Hại: chi phí doanh nghiệp, ngại tuyển nữ.",
"methods": "CTA, Concession-Rebuttal",
"src": "sổ ôn",
"id": "T2-022"
},
{
"type": "posneg",
"topic": "Giáo dục",
"q": "Many young people today spend a lot of time playing electronic games. Is this a positive or a negative development?",
"hint": "Tiêu cực nhiều hơn. B1: lợi ích nhỏ (phản xạ, giải trí). B2: sức khỏe, học tập, cô lập.",
"methods": "CTA, Concession-Rebuttal",
"src": "sổ ôn",
"id": "T2-023"
},
{
"type": "posneg",
"topic": "Việc làm và kinh doanh",
"q": "Some people prefer to have temporary jobs, which means they only work a few months in a year and use the rest of the time to do what they want. Is it a positive or negative development?",
"hint": "Chốt tích cực hoặc tiêu cực. B1: linh hoạt và trải nghiệm. B2: thiếu an toàn tài chính.",
"methods": "TCA, CTA",
"src": "sổ ôn",
"id": "T2-024"
},
{
"type": "outweigh",
"topic": "Xã hội, gia đình và người cao tuổi",
"q": "People in many countries are living longer than before. Do the advantages of an ageing population outweigh the disadvantages?",
"hint": "Hại hơn lợi (hoặc ngược lại, chốt một bên). Lợi: kinh nghiệm, người già tham gia cộng đồng. Hại: gánh nặng y tế và lương hưu.",
"methods": "CTA, TCA",
"src": "sổ ôn",
"id": "T2-025"
},
{
"type": "posneg",
"topic": "Sức khỏe, ăn uống và thể thao",
"q": "Professional athletes are paid very high salaries. Is this a positive or negative development?",
"hint": "Chốt một bên. B1: lương cao ghi nhận nỗ lực và tạo hình mẫu. B2: lệch giá trị khi so với bác sĩ, giáo viên.",
"methods": "CBA, Individual vs Society",
"src": "sổ ôn",
"id": "T2-026"
},
{
"type": "causesol",
"topic": "Xã hội, gia đình và người cao tuổi",
"q": "Today there is a great increase in anti-social behaviour and lack of respect to others. What are the causes of this problem? What measures can be taken to reduce this problem?",
"hint": "Nguyên nhân: giáo dục gia đình yếu, ảnh hưởng truyền thông. Giải pháp: giáo dục đạo đức ở trường, phạt cộng đồng. Mỗi giải pháp nối một nguyên nhân.",
"methods": "Causal Chain, Problem-Solution Matching",
"src": "sổ ôn",
"id": "T2-027"
},
{
"type": "causesol",
"topic": "Môi trường và động vật",
"q": "There are many environmental problems, such as the greenhouse effect and climate change and people have hardly found any solutions. Why is this the case? And what measures can be taken?",
"hint": "Nguyên nhân: lợi ích kinh tế ngắn hạn, thiếu hợp tác quốc tế. Giải pháp: luật khí thải, năng lượng tái tạo.",
"methods": "Causal Chain, TCA",
"src": "sổ ôn",
"id": "T2-028"
},
{
"type": "causesol",
"topic": "Luật và tội phạm",
"q": "Recent research suggests that the majority of criminals who are sent to prison commit crimes after they are released. Why is this the case? What can be done to solve this problem?",
"hint": "Nguyên nhân: thiếu kỹ năng và kỳ thị. Giải pháp: dạy nghề trong tù, hỗ trợ việc làm sau tù.",
"methods": "Causal Chain, Problem-Solution Matching",
"src": "sổ ôn",
"id": "T2-029"
},
{
"type": "causeeff",
"topic": "Xã hội, gia đình và người cao tuổi",
"q": "Nowadays, more and more people from different cities are spending more time away from their families. What are the possible reasons and the effects on the people themselves and their families?",
"hint": "Lý do: cơ hội việc làm và học tập. Hệ quả: cô đơn, gia đình ít gắn kết.",
"methods": "Causal Chain",
"src": "sổ ôn",
"id": "T2-030"
},
{
"type": "causesol",
"topic": "Sức khỏe, ăn uống và thể thao",
"q": "Many elderly people do not take regular exercise. Why is this? What can be done to encourage them?",
"hint": "Nguyên nhân: sức khỏe yếu, thiếu cơ sở vật chất phù hợp. Giải pháp: lớp thể dục cho người già, hỗ trợ cộng đồng.",
"methods": "Causal Chain, Problem-Solution Matching",
"src": "sổ ôn",
"id": "T2-031"
},
{
"type": "causeeff",
"topic": "Sức khỏe, ăn uống và thể thao",
"q": "Fast food consumption is rising in many countries. What are the causes and effects of this?",
"hint": "Nguyên nhân: tiện lợi, quảng cáo, giá rẻ. Hệ quả: béo phì và gánh nặng y tế.",
"methods": "Causal Chain",
"src": "sổ ôn",
"id": "T2-032"
},
{
"type": "twopart",
"topic": "Truyền thông và quảng cáo",
"q": "In some societies, sports and entertainment figures are more valued than professionals such as doctors and teachers. Why is this the case, and do you consider it a positive or negative trend?",
"hint": "B1 nguyên nhân: truyền thông và thu nhập cao. B2: tiêu cực vì lệch giá trị xã hội. Kết luận phải chốt một bên.",
"methods": "Causal Chain, CBA",
"src": "sổ ôn",
"id": "T2-033"
},
{
"type": "twopart",
"topic": "Xã hội, gia đình và người cao tuổi",
"q": "Parents are putting a lot of pressure on their children to succeed. What are the reasons for this? Is it a positive or negative development?",
"hint": "B1: cạnh tranh việc làm, kỳ vọng. B2: tiêu cực nhưng áp lực vừa phải có thể tạo động lực.",
"methods": "Causal Chain, Concession-Rebuttal",
"src": "sổ ôn",
"id": "T2-034"
},
{
"type": "twopart",
"topic": "Giá trị và tâm lý",
"q": "People often think about creating an ideal society, but most of the times fail in making this happen. What is your opinion about an ideal society? How can we create an ideal society?",
"hint": "B1: ý kiến về xã hội lý tưởng (công bằng, an toàn). B2: cách tạo: giáo dục, luật, đầu tư công.",
"methods": "CBA, Problem-Solution Matching",
"src": "sổ ôn",
"id": "T2-035"
},
{
"type": "twopart",
"topic": "Giá trị và tâm lý",
"q": "Some people become famous because of their achievements, while others are famous simply for being famous. Why does this happen? Is this a positive or negative development?",
"hint": "B1: truyền thông và mạng xã hội khuếch đại. B2: tiêu cực vì hình mẫu sai lệch. Chốt rõ.",
"methods": "Causal Chain, CBA",
"src": "sổ ôn",
"id": "T2-036"
},
{
"type": "opinion",
"topic": "Giáo dục",
"q": "Some people believe that university education should be free for all students. To what extent do you agree or disagree?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-037"
},
{
"type": "opinion",
"topic": "Giáo dục",
"q": "Children should start learning a foreign language at primary school rather than secondary school. To what extent do you agree or disagree?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-038"
},
{
"type": "discussion",
"topic": "Giáo dục",
"q": "Some people think that a university should focus on giving students practical skills for work, while others believe it should provide knowledge for its own sake. Discuss both views and give your opinion.",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-039"
},
{
"type": "discussion",
"topic": "Giáo dục",
"q": "Some people believe that children should be allowed to choose the subjects they study at school, while others think schools should decide. Discuss both views and give your opinion.",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-040"
},
{
"type": "outweigh",
"topic": "Giáo dục",
"q": "More and more students are taking online courses instead of attending classes in person. Do the advantages of this trend outweigh the disadvantages?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-041"
},
{
"type": "causesol",
"topic": "Giáo dục",
"q": "In many countries, the number of students who drop out of school is increasing. What are the causes of this problem, and what solutions can you suggest?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-042"
},
{
"type": "twopart",
"topic": "Giáo dục",
"q": "Many students now take a gap year between finishing school and starting university. Why do they do this? Is it a positive or negative development?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-043"
},
{
"type": "advdis",
"topic": "Giáo dục",
"q": "Some schools use artificial intelligence tools to help students with homework. What are the advantages and disadvantages of this?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-044"
},
{
"type": "opinion",
"topic": "Việc làm và kinh doanh",
"q": "Some people think that a four-day working week would benefit both employees and companies. To what extent do you agree or disagree?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-045"
},
{
"type": "opinion",
"topic": "Việc làm và kinh doanh",
"q": "Companies should not be allowed to refuse a job applicant because of their age. To what extent do you agree or disagree?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-046"
},
{
"type": "discussion",
"topic": "Việc làm và kinh doanh",
"q": "Some people think it is better to choose a job they are passionate about, while others believe earning a high salary is more important. Discuss both views and give your opinion.",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-047"
},
{
"type": "discussion",
"topic": "Việc làm và kinh doanh",
"q": "Some people prefer to work for a large company, while others prefer to work for a small business. Discuss both views and give your opinion.",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-048"
},
{
"type": "outweigh",
"topic": "Việc làm và kinh doanh",
"q": "More and more people are working from home instead of going to an office. Do the advantages of this outweigh the disadvantages?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-049"
},
{
"type": "causeeff",
"topic": "Việc làm và kinh doanh",
"q": "In many countries, young people are changing jobs more frequently than in the past. Why is this happening, and what are the effects on individuals and companies?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-050"
},
{
"type": "posneg",
"topic": "Việc làm và kinh doanh",
"q": "In some countries, the salaries of company directors are much higher than those of ordinary workers. Is this a positive or negative development?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-051"
},
{
"type": "causesol",
"topic": "Việc làm và kinh doanh",
"q": "Many employees suffer from stress at work. What are the causes, and what can employers do to reduce it?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-052"
},
{
"type": "opinion",
"topic": "Xã hội, gia đình và người cao tuổi",
"q": "Parents should be required to attend parenting courses before having children. To what extent do you agree or disagree?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-053"
},
{
"type": "opinion",
"topic": "Xã hội, gia đình và người cao tuổi",
"q": "Children today have too much freedom compared with children in the past. To what extent do you agree or disagree?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-054"
},
{
"type": "discussion",
"topic": "Xã hội, gia đình và người cao tuổi",
"q": "Some people believe that elderly people should be looked after by their families, while others think the government should be responsible. Discuss both views and give your opinion.",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-055"
},
{
"type": "advdis",
"topic": "Xã hội, gia đình và người cao tuổi",
"q": "In many countries, people are choosing to live alone rather than with family. What are the advantages and disadvantages of this?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-056"
},
{
"type": "causesol",
"topic": "Xã hội, gia đình và người cao tuổi",
"q": "In many cities, people hardly know their neighbours. What are the causes of this, and how can communities become closer?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-057"
},
{
"type": "twopart",
"topic": "Xã hội, gia đình và người cao tuổi",
"q": "Many young people today are getting married later in life than in the past. Why is this happening? Is it a positive or negative trend?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-058"
},
{
"type": "causeeff",
"topic": "Xã hội, gia đình và người cao tuổi",
"q": "More and more people are moving from rural areas to cities. What are the reasons for this, and what effects does it have on the countryside?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-059"
},
{
"type": "opinion",
"topic": "Giá trị và tâm lý",
"q": "Success in life depends more on hard work than on luck. To what extent do you agree or disagree?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-060"
},
{
"type": "discussion",
"topic": "Giá trị và tâm lý",
"q": "Some people believe that money is the most important factor for happiness, while others think other things matter more. Discuss both views and give your opinion.",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-061"
},
{
"type": "twopart",
"topic": "Giá trị và tâm lý",
"q": "Many people compare themselves with others on social media. Why do they do this? What effects does it have on them?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-062"
},
{
"type": "posneg",
"topic": "Giá trị và tâm lý",
"q": "Competition is now encouraged in many schools and workplaces. Is this a positive or negative development?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-063"
},
{
"type": "opinion",
"topic": "Giá trị và tâm lý",
"q": "It is better to be a member of a group than to be the leader of a group. To what extent do you agree or disagree?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-064"
},
{
"type": "opinion",
"topic": "Chính phủ và chi tiêu công",
"q": "Governments should spend money on improving public transport rather than building new roads. To what extent do you agree or disagree?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-065"
},
{
"type": "discussion",
"topic": "Chính phủ và chi tiêu công",
"q": "Some people think governments should fund artists, musicians and writers, while others think this is a waste of public money. Discuss both views and give your opinion.",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-066"
},
{
"type": "opinion",
"topic": "Chính phủ và chi tiêu công",
"q": "Governments should tax unhealthy foods such as sugary drinks to improve public health. To what extent do you agree or disagree?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-067"
},
{
"type": "outweigh",
"topic": "Chính phủ và chi tiêu công",
"q": "Some countries provide a basic income to all citizens regardless of whether they work. Do the advantages of this outweigh the disadvantages?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-068"
},
{
"type": "causesol",
"topic": "Chính phủ và chi tiêu công",
"q": "Housing in many large cities has become too expensive for ordinary people. What are the causes of this problem, and what can governments do about it?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-069"
},
{
"type": "opinion",
"topic": "Môi trường và động vật",
"q": "Environmental problems are too big for individuals to solve; only governments and large companies can make a difference. To what extent do you agree or disagree?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-070"
},
{
"type": "discussion",
"topic": "Môi trường và động vật",
"q": "Some people think that the best way to protect the environment is to raise the price of fuel, while others think there are better methods. Discuss both views and give your opinion.",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-071"
},
{
"type": "causesol",
"topic": "Môi trường và động vật",
"q": "Plastic waste is causing serious damage to the oceans. What are the causes of this problem, and what solutions can be taken?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-072"
},
{
"type": "advdis",
"topic": "Môi trường và động vật",
"q": "Many people now buy second-hand clothes and furniture instead of new products. What are the advantages and disadvantages of this?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-073"
},
{
"type": "opinion",
"topic": "Môi trường và động vật",
"q": "Some people believe that it is wrong to keep wild animals in zoos. To what extent do you agree or disagree?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-074"
},
{
"type": "causeeff",
"topic": "Môi trường và động vật",
"q": "Many wild animal species are becoming endangered. What are the causes of this, and what are the consequences for the natural world?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-075"
},
{
"type": "posneg",
"topic": "Môi trường và động vật",
"q": "People today throw away more things than they repair. Is this a positive or negative development?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-076"
},
{
"type": "opinion",
"topic": "Sức khỏe, ăn uống và thể thao",
"q": "Physical education should be a compulsory subject in all schools. To what extent do you agree or disagree?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-077"
},
{
"type": "discussion",
"topic": "Sức khỏe, ăn uống và thể thao",
"q": "Some people say that individuals are responsible for their own health, while others believe governments should take responsibility. Discuss both views and give your opinion.",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-078"
},
{
"type": "causesol",
"topic": "Sức khỏe, ăn uống và thể thao",
"q": "The rate of obesity among children has increased in many countries. What are the causes, and how can this problem be solved?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-079"
},
{
"type": "posneg",
"topic": "Sức khỏe, ăn uống và thể thao",
"q": "Many people now look for medical information online instead of visiting a doctor. Is this a positive or negative development?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-080"
},
{
"type": "outweigh",
"topic": "Sức khỏe, ăn uống và thể thao",
"q": "Some people use fitness apps and smartwatches to track their health. Do the advantages of this outweigh the disadvantages?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-081"
},
{
"type": "opinion",
"topic": "Công nghệ và khoa học",
"q": "Artificial intelligence will soon replace most jobs done by humans. To what extent do you agree or disagree?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-082"
},
{
"type": "discussion",
"topic": "Công nghệ và khoa học",
"q": "Some people think that children should not be allowed to use smartphones until they are teenagers, while others disagree. Discuss both views and give your opinion.",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-083"
},
{
"type": "outweigh",
"topic": "Công nghệ và khoa học",
"q": "Many people now pay for goods and services using mobile phones instead of cash. Do the advantages of this outweigh the disadvantages?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-084"
},
{
"type": "causesol",
"topic": "Công nghệ và khoa học",
"q": "Many older people find it difficult to use modern technology. Why is this the case, and what can be done to help them?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-085"
},
{
"type": "posneg",
"topic": "Công nghệ và khoa học",
"q": "Computers are becoming more intelligent and can now do many tasks that people used to do. Is this a positive or negative development?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-086"
},
{
"type": "opinion",
"topic": "Công nghệ và khoa học",
"q": "Scientific research should be funded by governments rather than private companies. To what extent do you agree or disagree?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-087"
},
{
"type": "opinion",
"topic": "Truyền thông và quảng cáo",
"q": "Advertising aimed at children should be banned. To what extent do you agree or disagree?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-088"
},
{
"type": "discussion",
"topic": "Truyền thông và quảng cáo",
"q": "Some people think social media has made people more informed, while others think it spreads false information. Discuss both views and give your opinion.",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-089"
},
{
"type": "advdis",
"topic": "Truyền thông và quảng cáo",
"q": "More and more people get their news from social media rather than newspapers or television. What are the advantages and disadvantages of this?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-090"
},
{
"type": "causeeff",
"topic": "Truyền thông và quảng cáo",
"q": "Many young people want to become social media influencers. Why is this, and what effects could this have on society?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-091"
},
{
"type": "opinion",
"topic": "Luật và tội phạm",
"q": "The best way to reduce crime is to give longer prison sentences. To what extent do you agree or disagree?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-092"
},
{
"type": "discussion",
"topic": "Luật và tội phạm",
"q": "Some people think that young offenders should be punished in the same way as adults, while others believe they should be treated differently. Discuss both views and give your opinion.",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-093"
},
{
"type": "causesol",
"topic": "Luật và tội phạm",
"q": "Crime rates among young people are rising in many cities. What are the causes, and what can be done to reduce youth crime?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-094"
},
{
"type": "outweigh",
"topic": "Luật và tội phạm",
"q": "Many cities have installed surveillance cameras in public places. Do the advantages of this outweigh the disadvantages?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-095"
},
{
"type": "opinion",
"topic": "Luật và tội phạm",
"q": "Drivers should be required to retake their driving test every few years. To what extent do you agree or disagree?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-096"
},
{
"type": "opinion",
"topic": "Văn hóa, nghệ thuật, ngôn ngữ và toàn cầu hóa",
"q": "Historical objects in museums should be returned to the countries they originally came from. To what extent do you agree or disagree?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-097"
},
{
"type": "discussion",
"topic": "Văn hóa, nghệ thuật, ngôn ngữ và toàn cầu hóa",
"q": "Some people think that governments should spend money preserving old buildings, while others think the money should be used for new housing. Discuss both views and give your opinion.",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-098"
},
{
"type": "posneg",
"topic": "Văn hóa, nghệ thuật, ngôn ngữ và toàn cầu hóa",
"q": "People around the world increasingly wear the same clothes, eat the same food and watch the same films. Is this a positive or negative development?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-099"
},
{
"type": "causesol",
"topic": "Văn hóa, nghệ thuật, ngôn ngữ và toàn cầu hóa",
"q": "Many traditional skills and crafts are disappearing. Why is this happening, and what can be done to preserve them?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-100"
},
{
"type": "outweigh",
"topic": "Du lịch, nhập cư và di chuyển",
"q": "International tourism has become a huge industry. Do the advantages of international tourism outweigh the disadvantages?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-101"
},
{
"type": "discussion",
"topic": "Du lịch, nhập cư và di chuyển",
"q": "Some people think that studying abroad is the best way to prepare for a career, while others believe studying in one's own country is better. Discuss both views and give your opinion.",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-102"
},
{
"type": "causeeff",
"topic": "Du lịch, nhập cư và di chuyển",
"q": "Many popular tourist destinations are now overcrowded. What are the causes of this problem, and what effects does it have on local residents?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-103"
},
{
"type": "opinion",
"topic": "Du lịch, nhập cư và di chuyển",
"q": "Cheap flights have made travel easier, but they should be taxed more heavily because of their impact on the environment. To what extent do you agree or disagree?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-104"
},
{
"type": "causesol",
"topic": "Đô thị, nhà ở và giao thông",
"q": "Traffic congestion is becoming a serious problem in many big cities. What are the causes, and what measures can be taken to solve it?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-105"
},
{
"type": "opinion",
"topic": "Đô thị, nhà ở và giao thông",
"q": "Raising the price of fuel is the best way to reduce traffic and pollution. To what extent do you agree or disagree?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-106"
},
{
"type": "advdis",
"topic": "Đô thị, nhà ở và giao thông",
"q": "In many cities, more people now live in high-rise apartment buildings. What are the advantages and disadvantages of this?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-107"
},
{
"type": "discussion",
"topic": "Đô thị, nhà ở và giao thông",
"q": "Some people think new buildings should be designed to look attractive, while others think they should focus only on being practical. Discuss both views and give your opinion.",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-108"
},
{
"type": "twopart",
"topic": "Đô thị, nhà ở và giao thông",
"q": "Fewer people use bicycles in cities today than in the past. Why is this? How can cycling be encouraged?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-109"
},
{
"type": "opinion",
"topic": "Chính phủ và chi tiêu công",
"q": "Investing in healthcare is more important than investing in education. To what extent do you agree or disagree?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-110"
},
{
"type": "hybrid",
"topic": "Công nghệ và khoa học",
"q": "Some people believe that technology has made our lives more complicated. Why do they think so? Do you agree, and what can people do to make their lives simpler?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-111"
},
{
"type": "hybrid",
"topic": "Giáo dục",
"q": "Many children spend hours each day on homework. Why do teachers give so much homework? Do the benefits outweigh the drawbacks, and how much homework is appropriate?",
"hint": "",
"methods": "",
"src": "bổ sung",
"id": "T2-112"
}
],
"t1": [
{
"type": "line",
"prompt": "The graph shows the percentage of households with internet access in three countries between 2000 and 2020.",
"chart": {
"unit": "%",
"labels": [
"2000",
"2005",
"2010",
"2015",
"2020"
],
"series": [
{
"name": "Country A",
"data": [
5,
20,
45,
70,
90
]
},
{
"name": "Country B",
"data": [
10,
25,
40,
55,
65
]
},
{
"name": "Country C",
"data": [
2,
8,
20,
35,
60
]
}
]
},
"hint": "Overview: cả ba nước đều tăng, A tăng mạnh nhất. Body 1: A và C (xuất phát thấp, tăng nhanh). Body 2: B (tăng đều). Chú ý A vượt B khoảng năm 2010.",
"id": "T1-001"
},
{
"type": "line",
"prompt": "The graph shows the number of visitors (in thousands) to a national park in the UK from 2010 to 2022.",
"chart": {
"unit": "thousands",
"labels": [
"2010",
"2013",
"2016",
"2019",
"2022"
],
"series": [
{
"name": "Summer",
"data": [
120,
150,
170,
160,
180
]
},
{
"name": "Winter",
"data": [
40,
35,
30,
50,
90
]
}
]
},
"hint": "Overview: mùa hè luôn cao hơn, mùa đông tăng mạnh cuối kỳ. Nêu năm đỉnh hè và khoảng cách thu hẹp.",
"id": "T1-002"
},
{
"type": "line",
"prompt": "The graph shows the average monthly price (in dollars) of three types of fuel from 2015 to 2023.",
"chart": {
"unit": "$",
"labels": [
"2015",
"2017",
"2019",
"2021",
"2023"
],
"series": [
{
"name": "Petrol",
"data": [
2.4,
2.1,
2.7,
3.5,
3.1
]
},
{
"name": "Diesel",
"data": [
2.5,
2.3,
2.9,
3.8,
3.2
]
},
{
"name": "Gas",
"data": [
1.9,
1.7,
1.8,
2.2,
2.4
]
}
]
},
"hint": "Overview: petrol và diesel biến động cùng chiều, gas ổn định hơn. Body 1: petrol và diesel. Body 2: gas.",
"id": "T1-003"
},
{
"type": "bar",
"prompt": "The bar chart shows the average hours per week spent on three leisure activities by teenagers and adults.",
"chart": {
"unit": "hours/week",
"labels": [
"Video games",
"Social media",
"Reading"
],
"series": [
{
"name": "Teenagers",
"data": [
14,
12,
3
]
},
{
"name": "Adults",
"data": [
5,
7,
6
]
}
]
},
"hint": "Overview: thanh thiếu niên dành nhiều thời gian hơn cho trò chơi và mạng xã hội, người lớn đọc nhiều hơn. Chia nhóm theo hoạt động hoặc theo tuổi.",
"id": "T1-004"
},
{
"type": "bar",
"prompt": "The bar chart compares the percentage of students who passed an exam in five subjects in 2015 and 2023.",
"chart": {
"unit": "%",
"labels": [
"Maths",
"Science",
"History",
"Art",
"Languages"
],
"series": [
{
"name": "2015",
"data": [
62,
58,
71,
80,
55
]
},
{
"name": "2023",
"data": [
70,
66,
69,
85,
61
]
}
]
},
"hint": "Overview: 4 trên 5 môn tăng, History giảm nhẹ. Body 1: môn có tỷ lệ cao (Art, History). Body 2: môn thấp hơn.",
"id": "T1-005"
},
{
"type": "bar",
"prompt": "The bar chart shows the percentage of employees working from home in four industries in 2019 and 2022.",
"chart": {
"unit": "%",
"labels": [
"IT",
"Finance",
"Education",
"Retail"
],
"series": [
{
"name": "2019",
"data": [
15,
8,
5,
2
]
},
{
"name": "2022",
"data": [
68,
52,
30,
9
]
}
]
},
"hint": "Overview: mọi ngành đều tăng, IT cao nhất. Body 1: IT và Finance (tăng mạnh). Body 2: Education và Retail.",
"id": "T1-006"
},
{
"type": "pie",
"prompt": "The pie charts show the sources of electricity in a country in 1990 and 2020.",
"chart": {
"pies": [
{
"title": "1990",
"labels": [
"Coal",
"Gas",
"Nuclear",
"Renewables"
],
"data": [
55,
20,
15,
10
]
},
{
"title": "2020",
"labels": [
"Coal",
"Gas",
"Nuclear",
"Renewables"
],
"data": [
25,
30,
15,
30
]
}
]
},
"hint": "Overview: than giảm mạnh, tái tạo tăng gấp ba, hạt nhân không đổi. Body 1: 1990. Body 2: 2020 và thay đổi.",
"id": "T1-007"
},
{
"type": "pie",
"prompt": "The pie charts show how a typical household spent its monthly income in 2005 and 2022.",
"chart": {
"pies": [
{
"title": "2005",
"labels": [
"Housing",
"Food",
"Transport",
"Leisure",
"Savings",
"Other"
],
"data": [
30,
28,
12,
10,
8,
12
]
},
{
"title": "2022",
"labels": [
"Housing",
"Food",
"Transport",
"Leisure",
"Savings",
"Other"
],
"data": [
38,
20,
14,
12,
6,
10
]
}
]
},
"hint": "Overview: nhà ở tăng, thực phẩm giảm. Body 1: khoản chi lớn. Body 2: khoản chi nhỏ.",
"id": "T1-008"
},
{
"type": "table",
"prompt": "The table shows the number of international students (in thousands) in four countries in 2000, 2010 and 2020.",
"chart": {
"cols": [
"Country",
"2000",
"2010",
"2020"
],
"rows": [
[
"USA",
450,
690,
1000
],
[
"UK",
220,
380,
550
],
[
"Australia",
90,
250,
400
],
[
"Canada",
40,
130,
320
]
]
},
"hint": "Overview: cả bốn nước tăng, USA luôn cao nhất, Canada tăng nhanh nhất theo tỷ lệ. Body 1: USA và UK. Body 2: Australia và Canada.",
"id": "T1-009"
},
{
"type": "table",
"prompt": "The table shows the average annual rainfall and temperature in four cities.",
"chart": {
"cols": [
"City",
"Rainfall (mm)",
"Average temperature (°C)"
],
"rows": [
[
"Hanoi",
1700,
24
],
[
"Madrid",
440,
15
],
[
"Oslo",
760,
6
],
[
"Dubai",
100,
28
]
]
},
"hint": "Overview: Hanoi mưa nhiều nhất, Dubai nóng nhất và khô nhất. Body 1: mưa. Body 2: nhiệt độ. Đừng giải thích nguyên nhân.",
"id": "T1-010"
},
{
"type": "mixed",
"prompt": "The line graph shows the number of cars sold (in millions) from 2005 to 2020, and the pie chart shows the type of car sold in 2020.",
"chart": {
"parts": [
{
"kind": "line",
"title": "Cars sold (millions)",
"labels": [
"2005",
"2010",
"2015",
"2020"
],
"series": [
{
"name": "Cars sold",
"data": [
8,
10,
14,
17
]
}
]
},
{
"kind": "pie",
"title": "Type of car sold, 2020 (%)",
"labels": [
"Electric",
"Hybrid",
"Petrol",
"Diesel"
],
"data": [
35,
20,
35,
10
]
}
]
},
"hint": "Overview: doanh số tăng đều, năm 2020 xe điện và xăng bằng nhau và lớn nhất. Nối hai biểu đồ bằng cách tính xe điện khoảng 6 triệu chiếc năm 2020.",
"id": "T1-011"
},
{
"type": "mixed",
"prompt": "The bar chart shows the percentage of adults who use five social media platforms, and the table shows the average daily minutes spent on each.",
"chart": {
"parts": [
{
"kind": "bar",
"title": "% of adults using each platform",
"labels": [
"A",
"B",
"C",
"D",
"E"
],
"series": [
{
"name": "% users",
"data": [
62,
48,
35,
20,
10
]
}
]
},
{
"kind": "table",
"title": "Average daily minutes",
"cols": [
"Platform",
"Minutes per day"
],
"rows": [
[
"A",
45
],
[
"B",
90
],
[
"C",
25
],
[
"D",
60
],
[
"E",
15
]
]
}
]
},
"hint": "Overview: A có nhiều người dùng nhất, B dùng lâu nhất. Body 1: % người dùng. Body 2: thời gian dùng và so sánh với % người dùng.",
"id": "T1-012"
},
{
"type": "process",
"prompt": "The diagram shows how plastic bottles are recycled.",
"chart": {
"cycle": false,
"steps": [
"Bottles are collected",
"Sorted by colour",
"Washed",
"Shredded into flakes",
"Melted",
"Formed into pellets",
"Pellets sold to factories to make new products"
]
},
"hint": "Overview: 7 bước, bắt đầu từ thu gom, kết thúc là bán hạt nhựa. Body 1: bước 1 đến 4. Body 2: bước 5 đến 7. Dùng câu bị động.",
"id": "T1-013"
},
{
"type": "process",
"prompt": "The diagram shows how electricity is produced in a hydroelectric power station.",
"chart": {
"cycle": false,
"steps": [
"Water is held in a reservoir behind a dam",
"Water flows down through a pipe (penstock)",
"The water turns a turbine",
"The turbine drives a generator",
"Electricity passes through a transformer to the national grid",
"Water flows out into a river"
]
},
"hint": "Overview: 6 giai đoạn, nước chuyển thành điện. Body 1: hồ chứa đến tuabin. Body 2: máy phát đến lưới điện.",
"id": "T1-014"
},
{
"type": "process",
"prompt": "The diagram shows the life cycle of a butterfly.",
"chart": {
"cycle": true,
"steps": [
"Egg laid on a leaf",
"Caterpillar hatches, eats leaves and grows",
"Pupa inside a chrysalis (about 10 days)",
"Adult butterfly emerges and lays eggs"
]
},
"hint": "Overview: chu trình gồm 4 giai đoạn khép kín. Body 1: trứng và sâu. Body 2: nhộng và bướm trưởng thành, quay lại bước một.",
"id": "T1-015"
},
{
"type": "map",
"prompt": "The maps show a village in 1995 and today.",
"chart": {
"before": {
"title": "1995",
"items": [
"Farmland in the north",
"A small road through the centre",
"Houses in the south",
"A river on the east side (no bridge)"
]
},
"after": {
"title": "Today",
"items": [
"Shopping centre and car park replace the farmland in the north",
"The road is widened into a main road",
"More houses in the south",
"A bridge crosses the river in the east"
]
}
},
"hint": "Overview: làng được đô thị hóa. Body 1: phía bắc và trung tâm. Body 2: phía nam và sông.",
"id": "T1-016"
},
{
"type": "map",
"prompt": "The maps show the layout of a school library in 2000 and 2020.",
"chart": {
"before": {
"title": "2000",
"items": [
"Shelves along all walls",
"Librarian desk at the entrance",
"Reading tables in the centre",
"No computers"
]
},
"after": {
"title": "2020",
"items": [
"Fewer shelves",
"Computer area at the entrance",
"Self-service machines replace the librarian desk",
"Reading tables moved to the right",
"New café in the back corner"
]
}
},
"hint": "Overview: thư viện hiện đại hóa. Body 1: lối vào và khu máy tính. Body 2: bàn đọc, quán cà phê.",
"id": "T1-017"
},
{
"type": "map",
"prompt": "The maps show an island before and after tourism development.",
"chart": {
"before": {
"title": "Before",
"items": [
"Small fishing village on the west coast",
"Forest in the centre",
"Empty beach on the east"
]
},
"after": {
"title": "After",
"items": [
"Hotel and pier on the east beach",
"A road crosses the forest from west to east",
"Village unchanged",
"Small airport in the south"
]
}
},
"hint": "Overview: hòn đảo phát triển du lịch, làng không đổi. Nêu rõ phần không thay đổi.",
"id": "T1-018"
},
{
"type": "line",
"prompt": "The graph shows the proportion of the population aged 65 and over in three countries between 1980 and 2030 (projected).",
"chart": {
"unit": "%",
"labels": [
"1980",
"1990",
"2000",
"2010",
"2020",
"2030"
],
"series": [
{
"name": "Japan",
"data": [
9,
12,
17,
23,
29,
32
]
},
{
"name": "Vietnam",
"data": [
5,
5,
6,
7,
8,
12
]
},
{
"name": "USA",
"data": [
11,
12,
12,
13,
16,
20
]
}
]
},
"hint": "",
"id": "T1-019"
},
{
"type": "line",
"prompt": "The graph shows average daily water consumption per person (litres) in a city from January to December last year.",
"chart": {
"unit": "litres",
"labels": [
"Jan",
"Feb",
"Mar",
"Apr",
"May",
"Jun",
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"series": [
{
"name": "Water use",
"data": [
120,
118,
125,
140,
160,
185,
200,
195,
170,
145,
128,
122
]
}
]
},
"hint": "",
"id": "T1-020"
},
{
"type": "bar",
"prompt": "The bar chart shows the number of people (in millions) using three types of transport to commute in a city in 2000, 2010 and 2020.",
"chart": {
"unit": "millions",
"labels": [
"2000",
"2010",
"2020"
],
"series": [
{
"name": "Car",
"data": [
1.2,
1.8,
1.6
]
},
{
"name": "Bus",
"data": [
1.5,
1.1,
0.9
]
},
{
"name": "Metro",
"data": [
0.2,
0.6,
1.4
]
}
]
},
"hint": "",
"id": "T1-021"
},
{
"type": "bar",
"prompt": "The bar chart shows the average monthly spending (in dollars) of men and women on five categories.",
"chart": {
"unit": "$",
"labels": [
"Clothes",
"Food",
"Entertainment",
"Technology",
"Health"
],
"series": [
{
"name": "Men",
"data": [
60,
220,
110,
140,
50
]
},
{
"name": "Women",
"data": [
120,
200,
90,
70,
80
]
}
]
},
"hint": "",
"id": "T1-022"
},
{
"type": "pie",
"prompt": "The pie charts show the main reasons why people in a country moved house in 2000 and 2020.",
"chart": {
"pies": [
{
"title": "2000",
"labels": [
"Job",
"Family",
"Cheaper housing",
"Education",
"Other"
],
"data": [
40,
25,
15,
10,
10
]
},
{
"title": "2020",
"labels": [
"Job",
"Family",
"Cheaper housing",
"Education",
"Other"
],
"data": [
30,
15,
35,
12,
8
]
}
]
},
"hint": "",
"id": "T1-023"
},
{
"type": "pie",
"prompt": "The pie charts show how household waste was disposed of in a city in 2010 and 2025.",
"chart": {
"pies": [
{
"title": "2010",
"labels": [
"Landfill",
"Recycling",
"Incineration",
"Composting"
],
"data": [
65,
15,
15,
5
]
},
{
"title": "2025",
"labels": [
"Landfill",
"Recycling",
"Incineration",
"Composting"
],
"data": [
30,
40,
15,
15
]
}
]
},
"hint": "",
"id": "T1-024"
},
{
"type": "table",
"prompt": "The table shows the percentage of people in five age groups who used different devices to access the internet in 2024.",
"chart": {
"cols": [
"Age group",
"Smartphone",
"Laptop",
"Tablet",
"Smart TV"
],
"rows": [
[
"16–24",
98,
70,
30,
45
],
[
"25–34",
96,
75,
35,
50
],
[
"35–49",
92,
68,
40,
48
],
[
"50–64",
80,
55,
38,
35
],
[
"65+",
55,
40,
30,
20
]
]
},
"hint": "",
"id": "T1-025"
},
{
"type": "table",
"prompt": "The table shows the production (millions of tonnes) of four crops in Vietnam in 2000, 2010 and 2020.",
"chart": {
"cols": [
"Crop",
"2000",
"2010",
"2020"
],
"rows": [
[
"Rice",
32.5,
40.0,
42.8
],
[
"Coffee",
0.8,
1.1,
1.8
],
[
"Cashew",
0.07,
0.29,
0.35
],
[
"Pepper",
0.04,
0.11,
0.27
]
]
},
"hint": "",
"id": "T1-026"
},
{
"type": "mixed",
"prompt": "The bar chart shows the number of tourists (millions) visiting a country from 2016 to 2024, and the pie chart shows their main purpose of visit in 2024.",
"chart": {
"parts": [
{
"kind": "bar",
"title": "Tourists (millions)",
"labels": [
"2016",
"2018",
"2020",
"2022",
"2024"
],
"series": [
{
"name": "Tourists",
"data": [
10,
15.5,
3.8,
3.7,
17.5
]
}
]
},
{
"kind": "pie",
"title": "Purpose of visit, 2024 (%)",
"labels": [
"Holiday",
"Business",
"Visiting family",
"Study"
],
"data": [
62,
18,
14,
6
]
}
]
},
"hint": "",
"id": "T1-027"
},
{
"type": "process",
"prompt": "The diagram shows how coffee beans are produced and prepared for sale.",
"chart": {
"cycle": false,
"steps": [
"Coffee cherries are picked by hand",
"The cherries are soaked in water",
"The outer skin is removed by machine",
"Beans are dried in the sun for 1–2 weeks",
"Beans are roasted at around 200°C",
"Roasted beans are cooled and ground",
"Coffee is packed and sent to shops"
]
},
"hint": "",
"id": "T1-028"
},
{
"type": "process",
"prompt": "The diagram shows the water cycle.",
"chart": {
"cycle": true,
"steps": [
"The sun heats water in seas and lakes, causing evaporation",
"Water vapour rises and cools",
"Condensation forms clouds",
"Water falls as rain or snow (precipitation)",
"Water runs off into rivers or soaks into the ground",
"Rivers and groundwater return water to the sea"
]
},
"hint": "",
"id": "T1-029"
},
{
"type": "map",
"prompt": "The maps show changes to a city centre between 2005 and now.",
"chart": {
"before": {
"title": "2005",
"items": [
"Large car park in the centre",
"Bus station in the north",
"Small market in the west",
"Factory beside the river in the south"
]
},
"after": {
"title": "Now",
"items": [
"Car park replaced by a pedestrian square with trees",
"Bus station unchanged",
"Market rebuilt as a modern shopping mall",
"Factory converted into apartments and a riverside walkway"
]
}
},
"hint": "",
"id": "T1-030"
},
{
"type": "map",
"prompt": "The plans show a university campus at present and the proposed changes for next year.",
"chart": {
"before": {
"title": "Present",
"items": [
"Library in the centre",
"Sports field in the east",
"Car park in the south",
"Student housing in the north-west"
]
},
"after": {
"title": "Proposed",
"items": [
"Library extended with a study centre",
"Sports field reduced; new sports hall built",
"Car park replaced by a bus stop and bicycle parking",
"New student housing in the north-east"
]
}
},
"hint": "",
"id": "T1-031"
}
],
"gt": [
{
"id": "GT-001",
"tone": "formal",
"q": "You recently bought a piece of equipment for your kitchen, but it did not work. You phoned the shop but no action was taken. Write a letter to the shop manager. In your letter: describe the problem with the equipment; explain what happened when you phoned the shop; say what you would like the manager to do."
},
{
"id": "GT-002",
"tone": "formal",
"q": "You have seen an advertisement for a part-time job at a local hotel. Write a letter to the manager. In your letter: say which job you are interested in; describe your relevant experience; explain when you are available for an interview."
},
{
"id": "GT-003",
"tone": "formal",
"q": "There are not enough facilities for young people in your area. Write a letter to the local council. In your letter: describe the situation; explain how it affects young people; suggest what facilities should be provided."
},
{
"id": "GT-004",
"tone": "formal",
"q": "You recently stayed at a hotel and left a personal item in your room. Write a letter to the hotel manager. In your letter: give details of your stay; describe the item you left; tell the manager what you would like them to do."
},
{
"id": "GT-005",
"tone": "formal",
"q": "You work for a company and would like to take a course to improve your skills. Write a letter to your manager. In your letter: describe the course; explain how it will help you in your job; ask for time off or financial support."
},
{
"id": "GT-006",
"tone": "formal",
"q": "The bus service in your area has recently become unreliable. Write a letter to the transport company. In your letter: describe the problems; explain how they affect you; suggest improvements."
},
{
"id": "GT-007",
"tone": "semi",
"q": "Your neighbour has been making a lot of noise late at night. Write a letter to your neighbour. In your letter: explain the situation; describe how it affects you; suggest a solution."
},
{
"id": "GT-008",
"tone": "semi",
"q": "You are organising a class reunion for your former teacher's retirement. Write a letter to your former teacher. In your letter: explain the reason for the event; give details of the plans; invite the teacher to give a short speech."
},
{
"id": "GT-009",
"tone": "semi",
"q": "You have recently moved to a new apartment and the landlord has not fixed several problems. Write a letter to your landlord. In your letter: describe the problems; explain what you have already done; say what you want the landlord to do and by when."
},
{
"id": "GT-010",
"tone": "semi",
"q": "You borrowed a book from a colleague and accidentally damaged it. Write a letter to your colleague. In your letter: apologise; explain what happened; say what you will do to make up for it."
},
{
"id": "GT-011",
"tone": "informal",
"q": "A friend is coming to visit your city for the first time. Write a letter to your friend. In your letter: suggest places to visit; recommend where to stay; give advice about getting around."
},
{
"id": "GT-012",
"tone": "informal",
"q": "You recently went on holiday with a friend who lives in another country. Write a letter to your friend. In your letter: thank them for the holiday; say what you enjoyed most; invite them to visit you."
},
{
"id": "GT-013",
"tone": "informal",
"q": "A friend has asked for your advice about learning English. Write a letter to your friend. In your letter: share your own experience; give practical tips; recommend some useful resources."
},
{
"id": "GT-014",
"tone": "informal",
"q": "You cannot attend a friend's wedding. Write a letter to your friend. In your letter: congratulate them; explain why you cannot attend; suggest another way to celebrate together."
},
{
"id": "GT-015",
"tone": "informal",
"q": "You have started a new job. Write a letter to an old friend. In your letter: describe your new job; say what you like and dislike about it; suggest meeting up soon."
}
],
"topics": [
{
"name": "Giáo dục",
"angles": "Học sinh (kỹ năng, áp lực). Xã hội (lao động, bình đẳng). Chi phí và ai trả.",
"common": "Môn học và chương trình (nghệ thuật, tiền, tái chế); học tại nhà; chi phí đại học; trường và phụ huynh ai dạy gì; tuổi bắt đầu đi học; công nghệ trong lớp; áp lực học tập; hoạt động ngoại khóa; kiến thức rộng hay chuyên sâu; giáo dục miễn phí hay do nhà nước trả; học trực tuyến thay lớp học truyền thống; điểm số và kiểm tra",
"vocab": [
{
"w": "curriculum",
"vi": "chương trình học",
"col": "overhaul the curriculum"
},
{
"w": "critical thinking",
"vi": "tư duy phản biện",
"col": "foster critical thinking"
},
{
"w": "practical skills",
"vi": "kỹ năng thực tế",
"col": "equip students with practical skills"
},
{
"w": "rote learning",
"vi": "học vẹt",
"col": "rely on rote learning"
},
{
"w": "extracurricular activities",
"vi": "hoạt động ngoại khóa",
"col": "take part in extracurricular activities"
},
{
"w": "well-rounded education",
"vi": "nền giáo dục toàn diện",
"col": "provide a well-rounded education"
},
{
"w": "tuition fees",
"vi": "học phí",
"col": "rising tuition fees"
},
{
"w": "peer pressure",
"vi": "áp lực từ bạn bè",
"col": "succumb to peer pressure"
},
{
"w": "attention span",
"vi": "khả năng tập trung",
"col": "shorten attention spans"
},
{
"w": "tertiary education",
"vi": "giáo dục đại học",
"col": "access tertiary education"
},
{
"w": "drop out",
"vi": "bỏ học",
"col": "drop out of school"
},
{
"w": "lifelong learning",
"vi": "học tập suốt đời",
"col": "encourage lifelong learning"
}
],
"para": [
"students = learners, pupils, young people in education",
"schools = educational institutions",
"teach = instruct, impart knowledge, equip with",
"subject = discipline, area of study",
"university = higher education, tertiary level"
],
"pro": "Học thực tế chuẩn bị đi làm. Phát triển kỹ năng mềm và tư duy. Giảm áp lực thi cử.",
"con": "Bỏ lỡ kiến thức nền. Bất bình đẳng cơ hội (trường nghèo thiếu thiết bị). Học tại nhà thiếu giao tiếp xã hội."
},
{
"name": "Việc làm và kinh doanh",
"angles": "Người lao động (thu nhập, hài lòng, sức khỏe). Doanh nghiệp (năng suất, chi phí). Xã hội (việc làm, bình đẳng).",
"common": "Sống không cần làm việc; làm việc vì tiền; việc tạm thời; nghỉ thai sản; không được từ chối ứng viên vì tuổi; lương CEO; sáng tạo hay chuyên môn; đồng phục; kỹ năng máy tính; đi làm xa nhà; Công ty trả tiền dọn ô nhiễm; lãnh đạo có tuổi hay trẻ; phát triển kinh tế và môi trường; đào tạo và doanh nghiệp; chọn nghề vì đam mê hay tiền; làm việc tại nhà; tuổi nghỉ hưu; công ty lớn và doanh nghiệp nhỏ",
"vocab": [
{
"w": "work-life balance",
"vi": "cân bằng công việc và cuộc sống",
"col": "maintain a healthy work-life balance"
},
{
"w": "job security",
"vi": "sự ổn định việc làm",
"col": "lack of job security"
},
{
"w": "job satisfaction",
"vi": "sự hài lòng với công việc",
"col": "derive job satisfaction"
},
{
"w": "productivity",
"vi": "năng suất",
"col": "boost productivity"
},
{
"w": "burnout",
"vi": "kiệt sức",
"col": "suffer from burnout"
},
{
"w": "skilled workforce",
"vi": "lực lượng lao động có kỹ năng",
"col": "develop a skilled workforce"
},
{
"w": "career prospects",
"vi": "triển vọng nghề nghiệp",
"col": "enhance career prospects"
},
{
"w": "flexible working hours",
"vi": "giờ làm linh hoạt",
"col": "offer flexible working hours"
},
{
"w": "corporate responsibility",
"vi": "trách nhiệm doanh nghiệp",
"col": "bear corporate responsibility"
},
{
"w": "profit margin",
"vi": "biên lợi nhuận",
"col": "maximise profit margins"
},
{
"w": "polluter pays",
"vi": "người gây ô nhiễm trả tiền",
"col": "the polluter pays principle"
},
{
"w": "shareholder",
"vi": "cổ đông",
"col": "satisfy shareholders"
}
],
"para": [
"job = occupation, position, career",
"employee = staff member, worker",
"employer = company, organisation, recruiter",
"company = firm, corporation, enterprise",
"leader = executive, manager, director",
"profit = earnings, revenue"
],
"pro": "Tăng năng suất và động lực. Thu nhập ổn định, tự lập tài chính. Phát triển kỹ năng và quan hệ. Doanh nghiệp tạo việc làm và gây ra tác hại thì phải trả. Lãnh đạo có kinh nghiệm quyết đoán. Công ty tư nhân đổi mới nhanh.",
"con": "Kiệt sức, mất cân bằng cuộc sống. Việc tạm thời thiếu an toàn. Chi phí cho doanh nghiệp (nghỉ thai sản, lương cao). Chính phủ có nguồn lực lớn hơn. Lãnh đạo trẻ nhạy với đổi mới. Chi phí đẩy lên giá hàng."
},
{
"name": "Xã hội, gia đình và người cao tuổi",
"angles": "Cá nhân (tâm lý, sức khỏe). Gia đình (gắn kết, thời gian). Cộng đồng và nhà nước (hỗ trợ, chi phí).",
"common": "Hành vi chống đối xã hội; công viên thành vườn rau; dân số đô thị tăng, nhà nhỏ; người dân nông thôn ra thành phố; hàng xóm xa cách; ít thời gian ở nhà; xa gia đình; thế hệ già và trẻ; phong tục truyền thống; Trẻ em ngày nay được tự do hơn; áp lực thành công; ai đưa con đi học; lối sống thay đổi và quan hệ gia đình; khóa học làm cha mẹ; bạn bè và bạn đời của con; chăm sóc người già; dân số già đi; người cao tuổi ít vận động; chăm sóc người già; trẻ em chơi và sử dụng thiết bị",
"vocab": [
{
"w": "social cohesion",
"vi": "sự gắn kết xã hội",
"col": "undermine social cohesion"
},
{
"w": "anti-social behaviour",
"vi": "hành vi chống đối xã hội",
"col": "curb anti-social behaviour"
},
{
"w": "urbanisation",
"vi": "đô thị hóa",
"col": "rapid urbanisation"
},
{
"w": "overcrowding",
"vi": "quá tải dân cư",
"col": "cause overcrowding"
},
{
"w": "sense of community",
"vi": "tinh thần cộng đồng",
"col": "foster a sense of community"
},
{
"w": "isolation",
"vi": "sự cô lập",
"col": "social isolation"
},
{
"w": "generation gap",
"vi": "khoảng cách thế hệ",
"col": "bridge the generation gap"
},
{
"w": "upbringing",
"vi": "cách nuôi dạy",
"col": "a strict upbringing"
},
{
"w": "parental guidance",
"vi": "sự hướng dẫn của cha mẹ",
"col": "provide parental guidance"
},
{
"w": "authoritative",
"vi": "có uy quyền",
"col": "an authoritative parenting style"
},
{
"w": "independence",
"vi": "tính tự lập",
"col": "foster independence"
},
{
"w": "ageing population",
"vi": "dân số già hóa",
"col": "cope with an ageing population"
},
{
"w": "elderly care",
"vi": "chăm sóc người cao tuổi",
"col": "provide elderly care"
}
],
"para": [
"people = individuals, citizens, members of society",
"society = the community, the wider public",
"problem = issue, challenge, concern",
"children = youngsters, young people, offspring",
"parents = caregivers, guardians",
"family = household, relatives"
],
"pro": "Cộng đồng gắn kết hơn, giảm tội phạm vặt. Cải thiện mức sống và cơ hội. Bảo tồn giá trị truyền thống. Tự do giúp trẻ tự lập và sáng tạo. Khóa học nâng chất lượng nuôi dạy. Gắn kết gia đình bền hơn.",
"con": "Đô thị quá tải, giá nhà tăng. Làng quê mất lao động trẻ. Cá nhân cô lập, khoảng cách thế hệ rộng hơn. Thiếu kỷ luật và rủi ro an toàn. Áp lực làm trẻ lo âu. Gia đình ít thời gian bên nhau."
},
{
"name": "Giá trị và tâm lý",
"angles": "Động lực và áp lực cá nhân. Hoàn cảnh bên ngoài (xuất phát, may mắn). Tác động lên xã hội và người khác.",
"common": "Thành công do nỗ lực hay may mắn; tiền có mang lại hạnh phúc; người nổi tiếng và ảnh hưởng; xã hội lý tưởng; áp lực và cạnh tranh; tính cách và thói quen; làm theo xu hướng; thái độ với thất bại",
"vocab": [
{
"w": "determination",
"vi": "quyết tâm",
"col": "show great determination"
},
{
"w": "a sense of achievement",
"vi": "cảm giác thành tựu",
"col": "gain a sense of achievement"
},
{
"w": "peer pressure",
"vi": "áp lực từ bạn bè",
"col": "succumb to peer pressure"
},
{
"w": "role model",
"vi": "hình mẫu",
"col": "serve as a role model"
},
{
"w": "materialistic",
"vi": "coi trọng vật chất",
"col": "a materialistic society"
},
{
"w": "fulfilment",
"vi": "sự viên mãn",
"col": "find personal fulfilment"
},
{
"w": "self-esteem",
"vi": "lòng tự trọng",
"col": "boost self-esteem"
},
{
"w": "competitiveness",
"vi": "tính cạnh tranh",
"col": "foster healthy competitiveness"
},
{
"w": "ambition",
"vi": "tham vọng",
"col": "pursue one's ambitions"
},
{
"w": "celebrity culture",
"vi": "văn hóa người nổi tiếng",
"col": "obsession with celebrity culture"
},
{
"w": "social justice",
"vi": "công bằng xã hội",
"col": "promote social justice"
},
{
"w": "equality of opportunity",
"vi": "bình đẳng cơ hội",
"col": "ensure equality of opportunity"
}
],
"para": [
"success = achievement, accomplishment",
"happiness = well-being, contentment",
"famous = well-known, in the public eye",
"ideal = perfect, utopian, best possible"
],
"pro": "Nêu giá trị cốt lõi (động lực, tiến bộ, công bằng) rồi nối ví dụ đời thường. Dùng CBA: ý này đúng trong bối cảnh nào?",
"con": "Nêu giới hạn thực tế (hoàn cảnh xuất phát, áp lực, khác biệt cá nhân). Dùng Extreme Test: nếu ai cũng làm vậy thì sao?"
},
{
"name": "Chính phủ và chi tiêu công",
"angles": "Nhu cầu cấp thiết nhất. Lợi ích dài hạn. Ai chịu trách nhiệm (nhà nước, cá nhân, tư nhân).",
"common": "Chi tiền cho nghệ thuật hay y tế; nhà ở miễn phí; chi cho giáo dục và hoạt động rảnh; trách nhiệm sức khỏe công dân; tài trợ nghệ sĩ; chi cho đường sắt và đường bộ",
"vocab": [
{
"w": "allocate funding",
"vi": "phân bổ ngân sách",
"col": "allocate funding to"
},
{
"w": "public expenditure",
"vi": "chi tiêu công",
"col": "cut public expenditure"
},
{
"w": "taxpayers' money",
"vi": "tiền thuế",
"col": "spend taxpayers' money on"
},
{
"w": "priority",
"vi": "ưu tiên",
"col": "take priority over"
},
{
"w": "welfare",
"vi": "phúc lợi",
"col": "provide welfare support"
},
{
"w": "subsidise",
"vi": "trợ cấp",
"col": "subsidise housing"
},
{
"w": "legislation",
"vi": "luật pháp",
"col": "introduce legislation"
},
{
"w": "regulate",
"vi": "điều tiết",
"col": "regulate the market"
},
{
"w": "public services",
"vi": "dịch vụ công",
"col": "improve public services"
},
{
"w": "infrastructure",
"vi": "cơ sở hạ tầng",
"col": "invest in infrastructure"
},
{
"w": "social housing",
"vi": "nhà ở xã hội",
"col": "provide social housing"
},
{
"w": "a basic human right",
"vi": "quyền cơ bản",
"col": "be recognised as a basic human right"
}
],
"para": [
"government = authorities, the state, policymakers",
"spend money on = allocate funds to, invest in",
"provide = supply, offer, deliver",
"should = ought to, have a duty to, bear responsibility to"
],
"pro": "Nhà nước có nguồn lực và trách nhiệm với nhu cầu cơ bản. Đầu tư công mang lại lợi ích dài hạn. Giảm bất bình đẳng.",
"con": "Ngân sách hạn chế, phải ưu tiên. Dễ lãng phí và phụ thuộc trợ cấp. Cá nhân và tư nhân cũng có trách nhiệm."
},
{
"name": "Môi trường và động vật",
"angles": "Tác hại ngắn hạn và dài hạn. Ai gây ra và ai trả. Giải pháp: luật, công nghệ, thói quen.",
"common": "Biến đổi khí hậu và hiệu ứng nhà kính; nguồn nước ngọt; du lịch có trách nhiệm; vứt bỏ hay sửa chữa; xả thải; tái chế; di chuyển lên hành tinh khác; nhà nước hay cá nhân chịu trách nhiệm; bảo tồn động vật hoang dã; vườn thú; sống hài hòa với thiên nhiên; nước sạch và ô nhiễm",
"vocab": [
{
"w": "greenhouse gas emissions",
"vi": "khí thải nhà kính",
"col": "cut greenhouse gas emissions"
},
{
"w": "renewable energy",
"vi": "năng lượng tái tạo",
"col": "switch to renewable energy"
},
{
"w": "deforestation",
"vi": "phá rừng",
"col": "combat deforestation"
},
{
"w": "biodiversity",
"vi": "đa dạng sinh học",
"col": "protect biodiversity"
},
{
"w": "carbon footprint",
"vi": "dấu chân carbon",
"col": "reduce one's carbon footprint"
},
{
"w": "fossil fuels",
"vi": "nhiên liệu hóa thạch",
"col": "rely on fossil fuels"
},
{
"w": "sustainable",
"vi": "bền vững",
"col": "sustainable development"
},
{
"w": "throwaway culture",
"vi": "văn hóa dùng một lần",
"col": "a throwaway culture"
},
{
"w": "landfill",
"vi": "bãi rác",
"col": "end up in landfill"
},
{
"w": "water scarcity",
"vi": "khan hiếm nước",
"col": "tackle water scarcity"
},
{
"w": "endangered species",
"vi": "loài nguy cấp",
"col": "protect endangered species"
},
{
"w": "conservation",
"vi": "bảo tồn",
"col": "wildlife conservation"
}
],
"para": [
"environment = natural world, ecosystem",
"pollution = contamination, environmental degradation",
"climate change = global warming, rising temperatures"
],
"pro": "Bảo vệ hệ sinh thái cho thế hệ sau. Công nghệ sạch tạo việc làm. Tiết kiệm chi phí dài hạn.",
"con": "Chi phí chuyển đổi cao. Quốc gia nghèo khó theo kịp. Hành động cá nhân hiệu quả hạn chế nếu thiếu chính sách."
},
{
"name": "Sức khỏe, ăn uống và thể thao",
"angles": "Cá nhân (thói quen). Hệ thống y tế (chi phí). Chính sách (giáo dục, luật, thuế).",
"common": "Ưu tiên ngân sách y tế; ăn uống và đường; trách nhiệm sức khỏe cá nhân hay chính phủ; thông tin y tế trên mạng; y tế tư nhân; điện thoại và internet cho người già; thức ăn nhanh và béo phì; thể thao chuyên nghiệp và lương cao; tập thể dục cho người già; thể dục trong trường",
"vocab": [
{
"w": "public health",
"vi": "sức khỏe cộng đồng",
"col": "a public health issue"
},
{
"w": "balanced diet",
"vi": "chế độ ăn cân bằng",
"col": "maintain a balanced diet"
},
{
"w": "obesity",
"vi": "béo phì",
"col": "tackle obesity"
},
{
"w": "sedentary lifestyle",
"vi": "lối sống ít vận động",
"col": "lead a sedentary lifestyle"
},
{
"w": "preventive care",
"vi": "chăm sóc phòng ngừa",
"col": "invest in preventive care"
},
{
"w": "healthcare system",
"vi": "hệ thống y tế",
"col": "place a burden on the healthcare system"
},
{
"w": "life expectancy",
"vi": "tuổi thọ",
"col": "raise life expectancy"
},
{
"w": "self-diagnosis",
"vi": "tự chẩn đoán",
"col": "risk of self-diagnosis"
},
{
"w": "processed food",
"vi": "thực phẩm chế biến",
"col": "consume processed food"
},
{
"w": "chronic disease",
"vi": "bệnh mạn tính",
"col": "prevent chronic diseases"
},
{
"w": "fast food",
"vi": "đồ ăn nhanh",
"col": "a diet high in fast food"
},
{
"w": "physical activity",
"vi": "hoạt động thể chất",
"col": "take regular physical activity"
}
],
"para": [
"health = well-being, physical condition",
"doctor = medical professional, physician",
"unhealthy food = junk food, processed food"
],
"pro": "Phòng bệnh rẻ hơn chữa bệnh. Giáo dục dinh dưỡng giảm gánh nặng bệnh viện. Thông tin y tế trực tuyến tiện lợi.",
"con": "Tự chẩn đoán nguy hiểm. Y tế tư nhân tạo bất bình đẳng. Cá nhân cần chủ động, luật ép buộc xâm phạm tự do."
},
{
"name": "Công nghệ và khoa học",
"angles": "Tiện lợi và năng suất. Tác hại (việc làm, riêng tư, phụ thuộc). Ai bị bỏ lại phía sau.",
"common": "Nơi làm việc và người trẻ, người già; điện thoại và internet cho người cao tuổi; máy tính ngày càng thông minh; công nghệ và quan hệ xã hội; di cư lên hành tinh khác nhờ khoa học; nghiên cứu vũ trụ có đáng tiền; khoa học và đạo đức (nhân bản, biến đổi gen); trẻ em dùng thiết bị; thông tin tràn lan",
"vocab": [
{
"w": "automation",
"vi": "tự động hóa",
"col": "job losses caused by automation"
},
{
"w": "digital divide",
"vi": "khoảng cách số",
"col": "bridge the digital divide"
},
{
"w": "artificial intelligence",
"vi": "trí tuệ nhân tạo",
"col": "artificial intelligence"
},
{
"w": "privacy",
"vi": "quyền riêng tư",
"col": "invade privacy"
},
{
"w": "cutting-edge",
"vi": "tiên tiến",
"col": "cutting-edge technology"
},
{
"w": "dependent on",
"vi": "phụ thuộc vào",
"col": "overly dependent on technology"
},
{
"w": "face-to-face interaction",
"vi": "giao tiếp trực tiếp",
"col": "replace face-to-face interaction"
},
{
"w": "user-friendly",
"vi": "dễ dùng",
"col": "user-friendly devices"
},
{
"w": "digital literacy",
"vi": "kỹ năng số",
"col": "improve digital literacy"
},
{
"w": "streamline",
"vi": "tinh gọn",
"col": "streamline processes"
},
{
"w": "space exploration",
"vi": "khám phá vũ trụ",
"col": "fund space exploration"
},
{
"w": "scientific research",
"vi": "nghiên cứu khoa học",
"col": "invest in scientific research"
}
],
"para": [
"technology = technological advances, digital tools",
"computer = device, machine",
"internet = the web, online platforms"
],
"pro": "Tăng năng suất và tiện lợi. Mở rộng cơ hội cho người trẻ có kỹ năng số. Kết nối xa nhanh chóng.",
"con": "Người già bị bỏ lại phía sau. Mất việc vì tự động hóa. Giảm giao tiếp trực tiếp, phụ thuộc thiết bị."
},
{
"name": "Truyền thông và quảng cáo",
"angles": "Người tiêu dùng (ảnh hưởng, thao túng). Doanh nghiệp (lợi nhuận). Xã hội (giá trị, thông tin).",
"common": "Quảng cáo ảnh hưởng người tiêu dùng; thể thao tài trợ; tin tốt và tin xấu; truyền thông thiên vị; mạng xã hội; viết thư tay; truyền thông cho cá nhân",
"vocab": [
{
"w": "target audience",
"vi": "đối tượng mục tiêu",
"col": "reach a target audience"
},
{
"w": "consumerism",
"vi": "chủ nghĩa tiêu dùng",
"col": "fuel consumerism"
},
{
"w": "brand awareness",
"vi": "nhận diện thương hiệu",
"col": "raise brand awareness"
},
{
"w": "persuasive",
"vi": "có sức thuyết phục",
"col": "persuasive techniques"
},
{
"w": "impulse buying",
"vi": "mua sắm bốc đồng",
"col": "encourage impulse buying"
},
{
"w": "sponsorship",
"vi": "tài trợ",
"col": "sponsorship deals"
},
{
"w": "media coverage",
"vi": "đưa tin",
"col": "biased media coverage"
},
{
"w": "sensationalism",
"vi": "giật gân",
"col": "resort to sensationalism"
},
{
"w": "misleading",
"vi": "gây hiểu lầm",
"col": "misleading advertisements"
},
{
"w": "misinformation",
"vi": "thông tin sai lệch",
"col": "spread misinformation"
},
{
"w": "self-image",
"vi": "hình ảnh bản thân",
"col": "damage self-image"
},
{
"w": "news outlets",
"vi": "cơ quan báo chí",
"col": "mainstream news outlets"
}
],
"para": [
"advertisement = promotion, marketing campaign",
"media = press, news outlets, mass communication",
"consumer = shopper, customer, buyer",
"influence = shape, sway, affect"
],
"pro": "Thông tin sản phẩm, tạo việc làm và tài trợ thể thao. Tin tích cực nâng tinh thần. Mạng xã hội kết nối nhanh.",
"con": "Thao túng, kích thích tiêu dùng quá mức. Tin xấu gây lo âu, tin sai lan nhanh. Tác động xấu lên hình ảnh bản thân của trẻ."
},
{
"name": "Luật và tội phạm",
"angles": "Răn đe hay cải tạo. Nguyên nhân gốc (nghèo, giáo dục). Chi phí và hiệu quả.",
"common": "Tội phạm nghiêm trọng ở tuổi trẻ; án tù dài hay cách khác; tái phạm; luật giờ làm tối đa; một hệ thống luật chung; thi bằng lái hằng năm; tội phạm giảm nhờ công nghệ",
"vocab": [
{
"w": "deter",
"vi": "ngăn chặn",
"col": "deter potential offenders"
},
{
"w": "rehabilitation",
"vi": "cải tạo",
"col": "focus on rehabilitation"
},
{
"w": "reoffend",
"vi": "tái phạm",
"col": "reduce the risk of reoffending"
},
{
"w": "custodial sentence",
"vi": "án tù giam",
"col": "impose a custodial sentence"
},
{
"w": "juvenile offenders",
"vi": "tội phạm vị thành niên",
"col": "juvenile offenders"
},
{
"w": "law enforcement",
"vi": "thực thi pháp luật",
"col": "strengthen law enforcement"
},
{
"w": "crime rate",
"vi": "tỷ lệ tội phạm",
"col": "curb the crime rate"
},
{
"w": "surveillance",
"vi": "giám sát",
"col": "CCTV surveillance"
},
{
"w": "legal system",
"vi": "hệ thống pháp luật",
"col": "reform the legal system"
},
{
"w": "penalty",
"vi": "hình phạt",
"col": "impose harsher penalties"
},
{
"w": "root causes",
"vi": "nguyên nhân gốc",
"col": "address the root causes of crime"
},
{
"w": "community service",
"vi": "lao động công ích",
"col": "carry out community service"
}
],
"para": [
"crime = offence, unlawful activity",
"criminal = offender, lawbreaker",
"punishment = penalty, sanction",
"law = legislation, regulation"
],
"pro": "Hình phạt nặng răn đe. Luật rõ ràng bảo vệ người dân. Giám sát giảm tội phạm.",
"con": "Án tù không cải tạo, tăng tái phạm. Nguyên nhân gốc là nghèo và giáo dục. Luật cứng nhắc gây bất công."
},
{
"name": "Văn hóa, nghệ thuật, ngôn ngữ và toàn cầu hóa",
"angles": "Bảo tồn bản sắc. Giao lưu và mở rộng. Chi phí và ưu tiên so với nhu cầu khác.",
"common": "Chi tiền cho tác phẩm lớn ngoài trời; bảo tàng còn cần không khi có internet; trao đổi văn hóa và mất bản sắc; trưng bày tranh truyền thống hay hiện đại; trả cổ vật về nước gốc; tiếng Anh thành ngôn ngữ toàn cầu và ngôn ngữ nhỏ biến mất; thức ăn và phong tục truyền thống; thời trang toàn cầu",
"vocab": [
{
"w": "cultural heritage",
"vi": "di sản văn hóa",
"col": "preserve cultural heritage"
},
{
"w": "national identity",
"vi": "bản sắc quốc gia",
"col": "erode national identity"
},
{
"w": "cultural exchange",
"vi": "giao lưu văn hóa",
"col": "promote cultural exchange"
},
{
"w": "artefact",
"vi": "hiện vật",
"col": "historical artefacts"
},
{
"w": "exhibit",
"vi": "trưng bày",
"col": "exhibit works of art"
},
{
"w": "cultural diversity",
"vi": "đa dạng văn hóa",
"col": "celebrate cultural diversity"
},
{
"w": "globalisation",
"vi": "toàn cầu hóa",
"col": "the impact of globalisation"
},
{
"w": "public art",
"vi": "nghệ thuật công cộng",
"col": "public art installations"
},
{
"w": "tangible",
"vi": "hữu hình",
"col": "tangible evidence"
},
{
"w": "authentic experience",
"vi": "trải nghiệm chân thực",
"col": "an authentic experience"
},
{
"w": "lingua franca",
"vi": "ngôn ngữ chung",
"col": "English as a global lingua franca"
},
{
"w": "linguistic diversity",
"vi": "đa dạng ngôn ngữ",
"col": "preserve linguistic diversity"
}
],
"para": [
"museum = cultural institution, gallery",
"art = creative works, the arts",
"culture = heritage, traditions"
],
"pro": "Bảo tồn lịch sử và tạo cảm hứng. Thu hút du lịch. Giao lưu mở mang hiểu biết.",
"con": "Tốn kém so với nhu cầu cấp thiết. Internet cho phép tiếp cận thay thế. Mất bản sắc khi văn hóa bị đồng hóa."
},
{
"name": "Du lịch, nhập cư và di chuyển",
"angles": "Kinh tế địa phương. Văn hóa và cộng đồng. Môi trường và quá tải.",
"common": "Du lịch có hại hay có lợi cho cộng đồng địa phương; du lịch giá rẻ; nhập cư và lao động nước ngoài; chảy máu chất xám; học và làm việc ở nước ngoài; di chuyển xa nhà vì việc làm",
"vocab": [
{
"w": "mass tourism",
"vi": "du lịch đại trà",
"col": "the impact of mass tourism"
},
{
"w": "local economy",
"vi": "kinh tế địa phương",
"col": "boost the local economy"
},
{
"w": "brain drain",
"vi": "chảy máu chất xám",
"col": "cause a brain drain"
},
{
"w": "skilled migrants",
"vi": "lao động nhập cư có tay nghề",
"col": "attract skilled migrants"
},
{
"w": "cultural exchange",
"vi": "giao lưu văn hóa",
"col": "promote cultural exchange"
},
{
"w": "overcrowding",
"vi": "quá tải",
"col": "cause overcrowding at tourist sites"
},
{
"w": "host country",
"vi": "nước tiếp nhận",
"col": "integrate into the host country"
},
{
"w": "remittances",
"vi": "kiều hối",
"col": "send remittances home"
},
{
"w": "authentic experience",
"vi": "trải nghiệm chân thực",
"col": "seek an authentic experience"
},
{
"w": "environmental footprint",
"vi": "dấu chân môi trường",
"col": "reduce the environmental footprint of travel"
},
{
"w": "expatriate",
"vi": "người sống ở nước ngoài",
"col": "expatriate workers"
},
{
"w": "assimilate",
"vi": "hòa nhập",
"col": "assimilate into a new culture"
}
],
"para": [
"tourists = visitors, holidaymakers, travellers",
"immigrants = newcomers, migrant workers",
"go abroad = relocate overseas, study or work overseas",
"local people = residents, the host community"
],
"pro": "Tạo thu nhập và việc làm. Mở rộng hiểu biết văn hóa. Lao động nhập cư lấp thiếu hụt nhân lực.",
"con": "Quá tải, giá cả tăng, mất bản sắc. Chảy máu chất xám làm yếu nước gốc. Căng thẳng với cộng đồng địa phương."
},
{
"name": "Đô thị, nhà ở và giao thông",
"angles": "Chi phí và khả năng tiếp cận. Môi trường và sức khỏe. Công bằng giữa thành thị và nông thôn.",
"common": "Xe đạp ít được dùng; chi cho tàu điện hay đường bộ; thi lại bằng lái hằng năm; kẹt xe; tăng giá xăng; an toàn giao thông; nhà ở là quyền cơ bản; dân số đô thị tăng, nhà nhỏ; công viên và không gian xanh; thiết kế tòa nhà theo công năng hay vẻ ngoài; người dân rời nông thôn",
"vocab": [
{
"w": "traffic congestion",
"vi": "ùn tắc giao thông",
"col": "alleviate traffic congestion"
},
{
"w": "public transport",
"vi": "phương tiện công cộng",
"col": "an efficient public transport system"
},
{
"w": "commuters",
"vi": "người đi làm hằng ngày",
"col": "daily commuters"
},
{
"w": "road safety",
"vi": "an toàn đường bộ",
"col": "improve road safety"
},
{
"w": "fuel prices",
"vi": "giá nhiên liệu",
"col": "soaring fuel prices"
},
{
"w": "cycling lanes",
"vi": "làn xe đạp",
"col": "build cycling lanes"
},
{
"w": "carbon emissions",
"vi": "khí thải carbon",
"col": "cut carbon emissions"
},
{
"w": "rush hour",
"vi": "giờ cao điểm",
"col": "during rush hour"
},
{
"w": "infrastructure",
"vi": "cơ sở hạ tầng",
"col": "transport infrastructure"
},
{
"w": "private vehicles",
"vi": "xe cá nhân",
"col": "reliance on private vehicles"
},
{
"w": "affordable housing",
"vi": "nhà ở giá hợp lý",
"col": "provide affordable housing"
},
{
"w": "urban planning",
"vi": "quy hoạch đô thị",
"col": "sound urban planning"
}
],
"para": [
"transport = mobility, travel, commuting",
"car = private vehicle",
"road = highway, route"
],
"pro": "Giảm ùn tắc, giảm ô nhiễm. Tăng an toàn. Giảm phụ thuộc nhiên liệu.",
"con": "Chi phí hạ tầng lớn. Vùng nông thôn cần đường bộ. Phí và thuế làm gánh nặng người thu nhập thấp."
}
],
"para_t2": [
[
"Task 2: từ trong đề",
"Thay bằng"
],
[
"people",
"individuals; members of the public; citizens"
],
[
"children",
"youngsters; young people; minors"
],
[
"many people",
"a significant proportion of the population; numerous individuals"
],
[
"some people think / believe",
"it is widely held that; certain individuals contend that"
],
[
"others think",
"by contrast, a different school of thought holds that"
],
[
"important",
"crucial; vital; of paramount importance"
],
[
"increase (n)",
"a rise; growth; an upsurge"
],
[
"increase (v)",
"grow; climb; escalate"
],
[
"decrease (v)",
"decline; fall; diminish"
],
[
"problem",
"issue; challenge; concern; difficulty"
],
[
"solution",
"remedy; measure; way to tackle"
],
[
"cause",
"factor; reason; driving force; underlying trigger"
],
[
"effect",
"consequence; impact; repercussion; outcome"
],
[
"advantage",
"benefit; merit; upside; positive aspect"
],
[
"disadvantage",
"drawback; downside; shortcoming; negative aspect"
],
[
"positive development",
"beneficial trend; favourable change"
],
[
"negative development",
"detrimental trend; worrying change"
],
[
"agree",
"share this view; support this opinion"
],
[
"disagree",
"take issue with; oppose this view"
],
[
"the government",
"the authorities; policymakers; the state"
],
[
"should",
"ought to; have a duty to; is responsible for"
],
[
"nowadays",
"in recent years; in contemporary society; at present"
],
[
"in the past",
"historically; in previous generations; decades ago"
],
[
"more and more",
"an increasing number of; a growing proportion of"
],
[
"a lot of money",
"substantial funds; considerable resources"
],
[
"young people",
"the younger generation; adolescents; young adults"
],
[
"old people",
"the elderly; senior citizens; older generations"
],
[
"is it a positive or negative development",
"do the benefits outweigh the drawbacks; is this trend beneficial or harmful"
],
[
"what can be done",
"what measures can be taken; how can this be addressed"
],
[
"why",
"what factors account for this; what is behind this trend"
]
],
"para_t1": [],
"methods": [
{
"code": "TCA",
"name": "Temporal Contrast Analysis: đối chiếu theo thời gian",
"explain": "Đặt hai mốc thời gian cạnh nhau (xưa và nay, ngắn hạn và dài hạn) để cho thấy một thay đổi hoặc để so sánh giá trị của hai lựa chọn.",
"frame": "In the past, [A]. Nowadays, [B]. As a result, [C]. / In the short term, [X]. In the long run, however, [Y].",
"example": "Decades ago, students had to travel to campus to attend lectures. Today, recorded courses are available at any hour, so working adults increasingly choose to study online.",
"fits": "Causes + Effects, Discussion, Outweigh, Positive/Negative, Hybrid (phần Why)",
"ask": "Trước đây khác bây giờ thế nào? Lợi ích này có kéo dài không?"
},
{
"code": "CTA",
"name": "Characteristic Trait Association: gắn đặc điểm với hệ quả",
"explain": "Nêu một đặc điểm cốt lõi của đối tượng, rồi nối trực tiếp đặc điểm đó với lợi ích hoặc tác hại.",
"frame": "[SUBJECT] is [TRAIT]. This means that [CONSEQUENCE] for [GROUP].",
"example": "Online courses are self-paced. This suits working adults, but younger students who lack self-discipline may fall behind.",
"fits": "Adv/Disadv, Causes + Solutions, Positive/Negative",
"ask": "Đối tượng này có đặc điểm gì nổi bật? Đặc điểm đó dẫn đến điều gì?"
},
{
"code": "CBA",
"name": "Context-Based Argument: lập luận theo bối cảnh",
"explain": "Một nhận định đúng trong bối cảnh này nhưng không đúng trong bối cảnh khác. Dùng để đồng ý một phần và tránh kết luận tuyệt đối.",
"frame": "[CLAIM] holds true when [CONTEXT 1], but is less convincing when [CONTEXT 2].",
"example": "Longer sentences may be justified for violent crime, but they are less effective for minor offences, where rehabilitation works better.",
"fits": "Opinion (đồng ý một phần), Two-part, Positive/Negative",
"ask": "Nhận định đúng với ai, ở đâu, khi nào? Khi nào thì không đúng?"
},
{
"code": "Group Comparison",
"name": "So sánh theo nhóm đối tượng",
"explain": "Cùng một chính sách hoặc xu hướng tác động khác nhau lên các nhóm (trẻ và già, thành thị và nông thôn, thu nhập cao và thấp).",
"frame": "While [GROUP A] benefits from [X], [GROUP B] may face [Y].",
"example": "Online learning suits city workers with fast internet, but students in rural areas may struggle to stay connected.",
"fits": "Adv/Disadv, Outweigh, Positive/Negative",
"ask": "Ai được lợi và ai bị thiệt?"
},
{
"code": "Causal Chain",
"name": "Chuỗi nhân quả",
"explain": "Nối ba mắt xích A, B, C thay vì dừng ở một bước. Giúp đoạn văn sâu hơn mà không cần thêm ý mới.",
"frame": "[A] leads to [B], which in turn results in [C].",
"example": "Cheap processed food raises calorie intake, which in turn increases obesity rates and puts pressure on hospitals.",
"fits": "Causes + Effects, Causes + Solutions",
"ask": "Sau A thì điều gì xảy ra tiếp theo? Hậu quả cuối cùng là gì?"
},
{
"code": "Individual vs Society",
"name": "Cá nhân và xã hội",
"explain": "Đặt quyền lựa chọn của cá nhân cạnh chi phí hoặc lợi ích đối với xã hội.",
"frame": "Personal choice matters, but when [BEHAVIOUR] affects [SOCIETY], some regulation is justified.",
"example": "People may choose their own diet, but the cost of obesity-related illness falls on public hospitals.",
"fits": "Discussion, Opinion (chủ đề sức khỏe, môi trường, tội phạm)",
"ask": "Ai chịu chi phí? Khi nào xã hội có lý do can thiệp?"
},
{
"code": "Quality over Quantity",
"name": "Chất lượng hơn số lượng",
"explain": "Cho thấy vấn đề không nằm ở việc tăng thêm bao nhiêu mà ở cách sử dụng.",
"frame": "The issue is not how much [RESOURCE] is spent, but how effectively it is used.",
"example": "More prison places will not cut crime if released prisoners receive no training.",
"fits": "Opinion, Outweigh, Solutions",
"ask": "Tăng thêm có chắc cải thiện không? Cách làm quan trọng hơn con số ở chỗ nào?"
},
{
"code": "Concession-Rebuttal",
"name": "Nhượng bộ rồi phản bác",
"explain": "Công nhận phần hợp lý của quan điểm đối lập, rồi chỉ ra điểm còn thiếu của nó.",
"frame": "Admittedly, [OPPOSING POINT]. However, this overlooks [WEAKNESS].",
"example": "Admittedly, online classes reduce interaction. However, live sessions and group tasks can restore much of it.",
"fits": "Mọi dạng cần opinion, Outweigh, Positive/Negative",
"ask": "Phía bên kia đúng ở điểm nào? Điểm đó bị giới hạn ở đâu?"
},
{
"code": "Problem-Solution Matching",
"name": "Ghép giải pháp với nguyên nhân",
"explain": "Mỗi giải pháp trỏ về đúng một nguyên nhân đã nêu, kèm người thực hiện.",
"frame": "Since [CAUSE], [ACTOR] should [SOLUTION], which would [RESULT].",
"example": "Since many people lack nutritional knowledge, schools should teach healthy eating from an early age, which would improve choices at home.",
"fits": "Causes/Problems + Solutions, Two-part",
"ask": "Giải pháp này xử lý nguyên nhân nào? Ai là người làm?"
},
{
"code": "Extreme Test",
"name": "Thử với trường hợp cực đoan",
"explain": "Áp dụng nhận định cho mọi trường hợp để lộ chỗ vô lý. Dùng khi đề có các từ tuyệt đối như all, always, only.",
"frame": "If [CLAIM] were applied to everyone, [UNREASONABLE RESULT].",
"example": "If every offender were jailed for years, prisons would overflow and minor offenders would mix with hardened criminals.",
"fits": "Opinion (không đồng ý hoặc đồng ý một phần), Discussion",
"ask": "Nếu áp dụng cho tất cả thì chuyện gì xảy ra?"
}
],
"t1steps": [
[
"Bước 1: Đọc đề (2 phút)",
"Gạch chân: đối tượng, đơn vị, địa điểm, mốc thời gian. Xác định thì (quá khứ, hiện tại hay tương lai)."
],
[
"Bước 2: Tìm đặc điểm chính (3 phút)",
"Tìm 2 điểm nổi bật nhất: cao nhất, thấp nhất, tăng mạnh nhất, giảm, không đổi, đảo chiều. Với process và map, tìm số bước hoặc thay đổi lớn nhất."
],
[
"Bước 3: Chia nhóm (1 phút)",
"Chia số liệu thành 2 nhóm cho 2 đoạn thân bài (tăng và giảm, cao và thấp, giai đoạn đầu và cuối). Không kể từng số liệu một."
],
[
"Bước 4: Viết (13 phút)",
"4 đoạn: Intro (1 câu paraphrase), Overview (2 câu), Body 1, Body 2. Ít nhất 150 từ, nên 170 đến 190."
],
[
"Bước 5: Kiểm tra (1 phút)",
"Đơn vị, thì động từ, số liệu có khớp biểu đồ, mạo từ the, danh từ số nhiều."
]
],
"t1rules": [
[
"Intro",
"Đổi động từ và danh từ chính so với đề: shows thành illustrates, proportion thành percentage, between 2000 and 2020 thành over a 20-year period. Chỉ 1 câu."
],
[
"Overview",
"Bắt buộc có và đứng thành đoạn riêng. Nêu xu hướng chung hoặc điểm nổi bật, không có số liệu cụ thể. Không viết opinion hay dự đoán."
],
[
"Body 1 và Body 2",
"Mỗi đoạn một nhóm. Dẫn số liệu đỉnh, đáy, điểm đầu, điểm cuối, và so sánh giữa các đối tượng."
],
[
"Không có kết bài",
"Overview đã thay kết bài. Không viết In conclusion."
],
[
"Thì động từ",
"Mốc quá khứ dùng quá khứ đơn. Dự báo dùng will hoặc is expected to. Không có mốc thời gian dùng hiện tại đơn."
],
[
"Không viết",
"Không giải thích nguyên nhân (chart không nói thì không đoán), không ý kiến cá nhân, không số liệu ngoài biểu đồ."
]
],
"t1types": {
"line": {
"name": "Line graph",
"detect": "Một hoặc nhiều đường theo thời gian (năm, tháng).",
"intro": "The line graph illustrates/compares changes in [đối tượng] in [địa điểm] over a [số] year period from [năm] to [năm].",
"overview": "Overall, [đối tượng A] rose/grew, whereas [B] declined. [A] remained the highest/most popular throughout the period.",
"body1": "Nhóm tăng hoặc nhóm bắt đầu cao: điểm đầu, đỉnh, điểm cuối.",
"body2": "Nhóm giảm hoặc nhóm bắt đầu thấp: điểm đầu, đáy, điểm cuối. Nêu điểm hai đường cắt nhau nếu có.",
"phrases": "rose sharply to, climbed steadily, peaked at, bottomed out at, levelled off at, fluctuated between, overtook, surpassed",
"mistakes": "Sai thì; viết a dramatically rose; trộn từ danh từ và động từ (rose / a rise); quên đơn vị; kể từng năm."
},
"bar": {
"name": "Bar chart",
"detect": "Các cột so sánh các nhóm hoặc các năm.",
"intro": "The bar chart compares [đối tượng] in [nhóm] in [năm] / across [số] categories.",
"overview": "Overall, [nhóm A] was the highest in most categories, while [nhóm B] was the lowest. [Thay đổi chung nếu có nhiều năm].",
"body1": "Nhóm cột cao nhất: số liệu cao nhất, nhì, so sánh.",
"body2": "Nhóm cột thấp: số liệu thấp nhất, trung bình, so sánh với nhóm đầu.",
"phrases": "accounted for, stood at, was roughly double, was twice as high as, ranked second, lagged behind, the figure for X",
"mistakes": "Chép từng cột; không gộp nhóm; so sánh thiếu chủ ngữ; nhầm số lớn gấp mấy lần."
},
"pie": {
"name": "Pie chart",
"detect": "Hình tròn, tỷ lệ phần trăm, thường 2 hoặc 3 hình ở các năm khác nhau.",
"intro": "The pie charts illustrate the proportion of [đối tượng] by [tiêu chí] in [năm 1] and [năm 2].",
"overview": "Overall, [phần X] made up the largest share in both years, while [phần Y] was the smallest. [Phần Z] saw the most noticeable change.",
"body1": "Năm đầu: phần lớn nhất, nhì, phần nhỏ nhất.",
"body2": "Năm sau: so sánh thay đổi từng phần (tăng, giảm bao nhiêu điểm phần trăm).",
"phrases": "made up, accounted for, constituted, a quarter / a third / the majority, a tiny fraction, percentage points",
"mistakes": "Nhầm percent và percentage; không nêu thay đổi giữa các hình; viết cả 6 phần ở mỗi hình."
},
"table": {
"name": "Table",
"detect": "Bảng số liệu nhiều hàng và cột.",
"intro": "The table provides data on [đối tượng] in [địa điểm] in [năm / đơn vị].",
"overview": "Overall, [hàng A] had the highest figures in most categories, while [hàng B] had the lowest. [Một xu hướng chung theo cột].",
"body1": "Chọn cột hoặc hàng nổi bật nhất: so sánh các số cao nhất.",
"body2": "Phần còn lại: số thấp, ngoại lệ, mối tương quan nếu có.",
"phrases": "recorded, stood at, ranked first, by far the highest, in contrast, whereas, the lowest figure of",
"mistakes": "Liệt kê tất cả ô; không chọn đặc điểm chính; lẫn đơn vị."
},
"mixed": {
"name": "Mixed charts",
"detect": "Hai biểu đồ khác loại (ví dụ line và bar, bar và pie, table và chart).",
"intro": "The [chart 1] shows [nội dung 1], while the [chart 2] illustrates [nội dung 2].",
"overview": "Overall, [điểm chính của biểu đồ 1]. Similarly / In contrast, [điểm chính của biểu đồ 2]. Nối hai biểu đồ nếu có quan hệ.",
"body1": "Body 1: biểu đồ thứ nhất, đặc điểm chính và 3 đến 4 số liệu.",
"body2": "Body 2: biểu đồ thứ hai, nối với biểu đồ một bằng mối liên hệ nếu có.",
"phrases": "while, whereas, correspondingly, in line with, this is mirrored by, by comparison",
"mistakes": "Chỉ viết biểu đồ thứ nhất; không nối hai biểu đồ; hai đơn vị khác nhau bị nhầm."
},
"process": {
"name": "Process",
"detect": "Quy trình sản xuất hoặc vòng tuần hoàn, có các bước nối bằng mũi tên.",
"intro": "The diagram illustrates how [sản phẩm] is [produced / manufactured / recycled].",
"overview": "Overall, the process consists of [số] stages, beginning with [bước đầu] and ending with [bước cuối]. [Có hay không có vòng lặp].",
"body1": "Các bước 1 đến giữa: dùng Firstly, Next, After that. Câu bị động.",
"body2": "Các bước còn lại đến cuối: Following this, Finally, At the final stage.",
"phrases": "is fed into, is then heated, is transferred to, is followed by, once this is done, prior to, subsequently, a natural / manufactured process",
"mistakes": "Dùng chủ động thay vì bị động; thiếu từ chỉ thứ tự; bỏ bước; thêm ý kiến."
},
"map": {
"name": "Map",
"detect": "Hai hoặc nhiều bản đồ cùng một khu vực ở các thời điểm khác nhau.",
"intro": "The maps illustrate how [khu vực] changed between [năm] and [năm].",
"overview": "Overall, the area underwent significant development / became more urbanised. [Những thay đổi lớn nhất].",
"body1": "Thay đổi chính ở một nửa hoặc một khu vực (xây mới, bỏ đi, mở rộng).",
"body2": "Thay đổi còn lại và phần không thay đổi.",
"phrases": "was replaced by, was converted into, was demolished, was constructed, was expanded, to the north / south of, adjacent to, remained unchanged",
"mistakes": "Sai giới từ chỉ vị trí; dùng thì sai; không nói phần không đổi; kể từng ô."
}
},
"t1phr": [
[
"Tăng",
"rise, grow, climb, increase, surge, soar, rocket",
"rise sharply / steadily / gradually / slightly"
],
[
"Giảm",
"fall, decline, drop, decrease, dip, plummet, plunge",
"fall dramatically / significantly / slightly"
],
[
"Không đổi",
"remain stable, stay constant, level off, plateau, remain unchanged",
"remain stable at 20%"
],
[
"Dao động",
"fluctuate, vary, oscillate",
"fluctuate between 10% and 20%"
],
[
"Đỉnh và đáy",
"peak at, reach a peak of, hit a low of, bottom out at, reach a plateau",
"peak at 40% in 2010"
],
[
"Số liệu",
"account for, make up, constitute, stand at, amount to, represent",
"account for 30% of the total"
],
[
"So sánh",
"higher than, twice as high as, three times as many as, the same as, by far the highest, lag behind, overtake, surpass",
"by far the highest figure"
],
[
"Tỷ lệ",
"a quarter, a third, a half, the majority, a significant minority, a small proportion, roughly, approximately, just over, just under",
"just under a third"
],
[
"Thời gian",
"over the period, between X and Y, from X to Y, during the first half, by the end of, in the final year",
"by the end of the period"
],
[
"Cụm mở đầu",
"The graph illustrates, The chart compares, The table provides data on, The diagram depicts, The maps show how",
"The graph illustrates changes in"
],
[
"Cụm overview",
"Overall, it is clear that, In general, the most striking feature is, A notable trend is, The most significant change is",
"Overall, it is clear that"
],
[
"Process",
"Firstly, Next, After that, Following this, Subsequently, Finally, At the final stage, Once X has been done",
"is then heated; is followed by"
],
[
"Map",
"to the north of, adjacent to, next to, in the centre, was replaced by, was converted into, was demolished, was constructed, was expanded, remained unchanged",
"was converted into a car park"
]
],
"commonErrors": [
{
"wrong": "helps students developing",
"right": "helps students develop",
"type": "Ngữ pháp",
"rule": "help + tân ngữ + động từ nguyên mẫu, không dùng V-ing"
},
{
"wrong": "participate in watch TV",
"right": "participate in watching TV",
"type": "Ngữ pháp",
"rule": "Sau giới từ dùng V-ing"
},
{
"wrong": "prevent the reoffend",
"right": "prevent reoffending",
"type": "Từ loại",
"rule": "Cần danh động từ hoặc danh từ, không dùng the + động từ gốc"
},
{
"wrong": "the important of internet",
"right": "the importance of the internet",
"type": "Từ loại",
"rule": "Sau the cần danh từ, không dùng tính từ"
},
{
"wrong": "the same necessary as",
"right": "the same necessity as",
"type": "Từ loại",
"rule": "Dùng danh từ sau the same"
},
{
"wrong": "students' proposes",
"right": "students' aspirations",
"type": "Từ loại",
"rule": "Sở hữu cách cần danh từ"
},
{
"wrong": "a strongest solution",
"right": "the strongest solution",
"type": "Mạo từ",
"rule": "So sánh nhất đi với the"
},
{
"wrong": "an useful",
"right": "a useful",
"type": "Mạo từ",
"rule": "Dựa vào âm đầu: useful bắt đầu bằng âm /j/ nên dùng a"
},
{
"wrong": "In the other hand",
"right": "On the other hand",
"type": "Giới từ",
"rule": "Cụm cố định: on the other hand"
},
{
"wrong": "basing on",
"right": "based on",
"type": "Giới từ",
"rule": "Dùng dạng bị động based on"
},
{
"wrong": "required in exams",
"right": "required for exams",
"type": "Giới từ",
"rule": "required for + danh từ"
},
{
"wrong": "a quick glance of the arena",
"right": "a quick glance at the arena",
"type": "Giới từ",
"rule": "glance at"
},
{
"wrong": "making damages",
"right": "causing damage",
"type": "Collocation",
"rule": "cause damage, damage không đếm được"
},
{
"wrong": "bring fears",
"right": "cause fear",
"type": "Collocation",
"rule": "cause fear"
},
{
"wrong": "crimes they make",
"right": "crimes they commit",
"type": "Collocation",
"rule": "commit a crime"
},
{
"wrong": "criminal rate",
"right": "crime rate",
"type": "Collocation",
"rule": "the crime rate"
},
{
"wrong": "go for partly agreement",
"right": "agree to some extent",
"type": "Collocation",
"rule": "agree with this view to some extent"
},
{
"wrong": "pose dangerously to",
"right": "pose a danger to",
"type": "Từ loại",
"rule": "Cần danh từ sau pose"
},
{
"wrong": "deal with criminal",
"right": "deal with crime / criminals",
"type": "Từ loại",
"rule": "Sau with cần danh từ đúng dạng"
},
{
"wrong": "raise me many concerns",
"right": "I have some concerns about",
"type": "Ngữ pháp",
"rule": "raise không đi với tân ngữ chỉ người theo cách này"
},
{
"wrong": "others remains",
"right": "others remain",
"type": "Chủ ngữ - động từ",
"rule": "others là số nhiều"
},
{
"wrong": "The vulnerability of her lyrics appeal",
"right": "The vulnerability of her lyrics appeals",
"type": "Chủ ngữ - động từ",
"rule": "Tìm chủ ngữ thật, bỏ cụm of ..."
},
{
"wrong": "Beats, tunes, and rhythm, transcends",
"right": "Beats, tunes and rhythm transcend",
"type": "Chủ ngữ - động từ",
"rule": "Chủ ngữ số nhiều, không có dấu phẩy ngăn chủ ngữ và động từ"
},
{
"wrong": "will being the leading type",
"right": "will become the leading type",
"type": "Ngữ pháp",
"rule": "will + động từ nguyên mẫu"
},
{
"wrong": "recorded a dramatically rose",
"right": "rose dramatically",
"type": "Ngữ pháp",
"rule": "rose là động từ, không đứng sau a"
},
{
"wrong": "overpassed",
"right": "overtaken / surpassed",
"type": "Dùng sai từ",
"rule": "overtake hoặc surpass"
},
{
"wrong": "increasingly only slightly from 10% to 11%",
"right": "increasing only slightly from 10% to 11%",
"type": "Ngữ pháp",
"rule": "Cần V-ing song song với các động từ khác"
},
{
"wrong": "prejudice system",
"right": "justice system",
"type": "Dùng sai từ",
"rule": "justice = công lý, prejudice = định kiến"
},
{
"wrong": "parttern, constrast, acitivity, newpapers, advanatges",
"right": "pattern, contrast, activity, newspapers, advantages",
"type": "Chính tả",
"rule": "Đọc lại bài một lượt trước khi nộp"
},
{
"wrong": "Opinions are divided (đề Causes + Solutions)",
"right": "In recent years, [problem] has become a serious concern",
"type": "Chọn sai khuôn",
"rule": "Opinions are divided chỉ dùng cho đề có hai quan điểm"
},
{
"wrong": "both positive and negative (không chốt)",
"right": "largely positive hoặc mostly negative",
"type": "Chọn sai khuôn",
"rule": "Đề Positive/Negative phải chốt overall"
},
{
"wrong": "This essay will discuss both views and I prefer the latter",
"right": "While [A] has some merit, I believe [B] because [reason]",
"type": "Chọn sai khuôn",
"rule": "Thesis phải có lý do"
}
]
};
