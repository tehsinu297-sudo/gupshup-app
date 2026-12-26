import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
const $=s=>document.querySelector(s), app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const savedCfg=JSON.parse(localStorage.getItem('gupshup_cfg')||'{}');
/* v100: Language — default English (WhatsApp jaisa), Settings se Urdu.
   Urdu = app ki asal Roman Urdu. English mein DOM ke label badalte hain,
   user ke apne message/caption ko haath nahi lagta. */
const LANGS=[['en','English'],['ur','Urdu'],['hi','Hindi'],['ar','Arabic'],['ps','Pashto'],['bn','Bengali'],['es','Spanish'],['fr','French'],['de','German'],['pt','Portuguese'],['tr','Turkish'],['id','Indonesian'],['ru','Russian']];
let LANG=(()=>{try{const l=localStorage.getItem('gupshup_lang')||'en';return LANGS.some(x=>x[0]===l)?l:'en'}catch(e){return 'en'}})();
const langName=()=> (LANGS.find(x=>x[0]===LANG)||LANGS[0])[1];
function setDocLang(){document.documentElement.lang=LANG;document.documentElement.dir=(LANG==='ar'||LANG==='ps')?'rtl':'ltr'}
setDocLang();
const TR=[
['Tareeqa','How'],['Copy nahi hua','Copy failed'],['Photo hata di','Photo removed'],
['Aisa lagega','Preview'],['Wapas aane do','Allow back'],
['Tumhein yahan se nikala gaya hai','You were removed from here'],
['Tumhein mute kiya gaya hai','You are muted here'],
['Message bhejo','Send message'],['Jawab likho','Write a reply'],
['ne tumhari video like ki','liked your video'],
['ne tumhari video par comment kiya','commented on your video'],
['ne tumhare comment ka jawab diya','replied to your comment'],
['ne tumhara comment like kiya','liked your comment'],
['ne tumhari video save ki','saved your video'],
['ne tumhari video share ki','shared your video'],
['ne tumhari video repost ki','reposted your video'],
['ne tumhein follow kiya','started following you'],
['ne naya status lagaya','posted a new status'],
['ne tumhare message par reaction diya','reacted to your message'],
['nayi khabrein','new updates'],['Sab parh liya','All caught up'],
['Apne sheher ke room mein jao','Go to your city room'],
['Dost ko bulao','Invite a friend'],
['Din ka streak','Day streak'],['din ki streak','day streak'],['Aaj ka topic','Today\'s topic'],['Jawab likho, mehfil garam karo','Write your answer and join in'],['Streak inaam','Streak rewards'],['dost ke saath sab se lambi streak','longest streak with a friend'],['7, 30 aur 100 din par khaas sticker khulenge','Special stickers unlock at 7, 30 and 100 days'],['sab se lamba','longest'],
['Roz app kholo, streak barhta rahega','Open the app every day to grow your streak'],
['Monetize ki shartein','Monetize conditions'],
['Abhi koi activity nahi hai','No activity yet'],
['Video lagao, dost banao — like, comment, follow sab yahan aayega','Post a video, make friends — likes, comments and follows will show here'],
['Sab parha hua kar do','Mark all as read'],
['Online aa gaya hai — chat karo','is online now — say hi'],
['Koi tumhari video like kare to khabar mile','Get notified when someone likes your video'],
['Koi tumhara comment like kare to khabar mile','Get notified when someone likes your comment'],
['Koi tumhari video save kare to khabar mile','Get notified when someone saves your video'],
['Koi tumhari video share kare to khabar mile','Get notified when someone shares your video'],
['Koi tumhari video repost kare to khabar mile','Get notified when someone reposts your video'],
['Dost online aaye to ishara mile','Get a heads-up when a friend comes online'],
['Video like notifications','Video like notifications'],
['Comment like notifications','Comment like notifications'],
['Save notifications','Save notifications'],
['Share notifications','Share notifications'],
['Repost notifications','Repost notifications'],
['Dost online notification','Friend online notification'],
['Call notifications','Call notifications'],
['Koi call kare to khabar mile','Get notified when someone calls you'],
['Like khatam nahi hua','Could not remove like'],['Comment delete nahi hua','Comment could not be deleted'],
['Tumhein is room se ban kiya gaya hai','You are banned from this room'],
['thodi dair baad wapas aa sakte ho','you can come back after a while'],
['Reports nahi khuli','Reports could not be opened'],['Report delete nahi hui','Report could not be deleted'],
['Report nahi gayi','Report could not be sent'],['Report nahi bani, internet check karke dobara kholo','Report could not be built. Check your internet and open again'],
['Report mein wohi videos hain jo abhi app mein hain.','This report only shows videos still in the app.'],
['Apni saari private aur group chats ek file mein download kar lo, apne paas mehfooz rakhne ke liye.','Download all your private and group chats in one file to keep them safe.'],
['Dost ki private chat kholo, upar voice call aur video call ke button hain. App band ho to call ki notification aa sakti hai, lekin ring nahi bajegi — notification tap karke app kholo, phir call uthao. Mobile data par call na lage to WiFi par try karo.','Open a friend\u2019s private chat — the voice call and video call buttons are at the top. If the app is closed you may get a call notification, but it will not ring — tap the notification, open the app, then answer. If it does not connect on mobile data, try WiFi.'],
['Nikala hua','Removed'],['Cover badlo','Edit cover'],['Comments allow karo','Allow comments'],
['Video ki tafseel likho… #hashtag @dost','Describe your video… #hashtags @mentions'],
['Kon is video ko dekh sakta hai','Who can watch this video'],['Agay','Next'],['Drafts','Drafts'],
['Pichli report se','Since last report'],['Upar gaya','Went up'],['Neeche gaya','Went down'],
['Waisa hi hai','No change'],['Save ki hui videos yahan se kholo','Open your saved videos from here'],
['Logon ki bheji hui reports','Reports sent by people'],['ne report kiya','reported'],
['Music nahi laga, status bina music ke lag raha hai','Music could not be added, posting status without music'],
['Reply nahi gaya, dobara try karo','Reply could not be sent, try again'],
['Like nahi hua, dobara try karo','Could not like, try again'],
['Apni video repost nahi hoti','You cannot repost your own video'],
['Mic allow ho gaya','Microphone allowed'],
['Mic allow nahi hua — phone settings mein GupShup ko mic ki ijazat do','Microphone not allowed — allow mic for GupShup in phone settings'],
['Abhi Mic Allow Karo','Allow microphone now'],
['Pinned message','Pinned message'],
['se dosti dono taraf se khatam ho jayegi. Private chat band ho jayegi, dobara baat ke liye friend request bhejni paregi.','will no longer be your friend. The private chat will close, and a new friend request will be needed to talk again.'],
['Dosti khatam nahi hui, dobara try karo','Could not unfriend, try again'],
['Group bana lekin dost add nahi hue, dobara try karo','Group created, but friends could not be added. Try again'],
['Chat nahi khuli, dobara try karo','Chat could not be opened, try again'],
['Saaf bell, do sur','Clear bell, two notes'],['Paani ke bulbule jaisi','Like water bubbles'],
['Jise add karoge us ka sheher','Their city will become'],['ho jayega aur woh','and they will join the'],['Room mein aa jayega','Room'],
['ne apni following list chhupa rakhi hai. Followers upar wale tab mein dekh sakte ho.','has hidden their following list. You can see followers in the tab above.'],
['Setting save nahi hui, dobara try karo','Setting could not be saved, try again'],
['Pehle purana khufiya emoji likho','Type your current secret emoji first'],
['Purana emoji theek nahi hai','Current emoji is not correct'],
['Video drafts','Video drafts'],['Draft delete karo','Delete draft'],['Draft kholo','Open draft'],
['Abhi koi draft nahi hai','No drafts yet'],['Draft delete ho gaya','Draft deleted'],
['Reports','Reports'],['Abhi koi report nahi hai','No reports yet'],
['Report delete karo','Delete report'],['Report delete ho gayi','Report deleted'],
['Payout abhi on nahi hai','Payout is not on yet'],
['Shartein poori ho gayi hain. Payout on honay par yahin khabar milegi.','You have met the conditions. You will be told here when payout turns on.'],
['Gift aur Live wali kamai abhi on nahi hai.','Gift and Live earnings are not on yet.'],
['logo ne dekha','Views'],['ne dekha','Views'],['dekha','Views'],
['Video lagao','Post video'],['Videos Lagao','Post videos'],['video lagao','post a video'],
['Video dekho','Watch video'],['Nayi video','New video'],['nayi video lagao','post a new video'],
['Profile edit karo','Edit profile'],['Profile share karo','Share profile'],['Chat Karo','Chat'],['Chat karo','Chat'],
['Band Karo','Close'],['Band karo','Close'],['Wapas','Back'],['Bhejo','Send'],['bhejo','send'],
['Theek hai','OK'],['Haan','Yes'],['Nahi, Rehne Do','No, keep it'],['Nahi','No'],
['Dost banao','Add friend'],['Dost Hai','Friends'],['Dost hai','Friends'],['Request Bhejo','Send request'],
['Request bheji hui hai','Request sent'],['Request Band Hai','Requests off'],['Sirf Doston Ke Liye','Friends only'],
['Sirf doston ke liye','Friends only'],['Sirf dost','Friends only'],['Sirf main','Only me'],['Sab log','Everyone'],
['Kisi ko nahi','Nobody'],['Kuch logon ko chhupao','Hide from some people'],
['Status kis ko show ho?','Who can see my status?'],['Status kis kis ko dikhe','Status privacy'],
['Status kaun dekh sakta hai?','Who can see my status?'],
['Chhupayi chats yahan se khulti hain','Hidden chats open from here'],['Chhupayi chats','Hidden chats'],
['Chat chhupao','Hide chat'],['Chat wapas lao','Unhide chat'],['Chat chhup gayi','Chat hidden'],
['Chat wapas aa gayi','Chat unhidden'],['Koi chat chhupayi nahi hai','No hidden chats'],
['Khufiya emoji badlo','Change secret emoji'],['Khufiya emoji set karo','Set secret emoji'],
['Khufiya emoji','Secret emoji'],['Emoji Badlo','Change emoji'],['Emoji Set Karo','Set emoji'],
['Emoji save ho gaya','Emoji saved'],['Emoji theek nahi hai','That emoji is not valid'],
['Phone ke keyboard se ek emoji likho','Type one emoji with your phone keyboard'],
['Phone ke keyboard se emoji likho','Type an emoji with your phone keyboard'],
['Pehle apna khufiya emoji set karo','Set your secret emoji first'],
['Account ki maloomat','Account info'],['Khatarnaak hissa','Danger zone'],
['Kaun kya dekh sakta hai','Who can see what'],['Kaun rabta kar sakta hai','Who can contact me'],
['Message, group aur room alerts','Message, group and room alerts'],
['Cache aur data ka istemal','Cache and data usage'],['FAQ, support aur app info','FAQ, support and app info'],
['Dobara login karna hoga','You will need to log in again'],
['Awaaz aur vibration','Sound and vibration'],['Vibration ka andaaz','Vibration pattern'],
['Rooms mute karo','Mute rooms'],['Dikhawat (Display)','Appearance'],
['Madad aur maloomat','Help and info'],['Support se rabta karo','Contact support'],
['Email bhejo, jawab milega','Send an email, you will get a reply'],
['Tumhara data kaise istemal hota hai','How your data is used'],['App ke usool','App rules'],
['Home screen par GupShup app lagao','Add GupShup to your home screen'],['App Download Karo','Download app'],
['Screen ke upar notification pop karo','Pop notifications on screen'],
['Voice ke liye Allow ek hi dafa','Allow voice only once'],
['Following list hide karo','Hide following list'],
['Group badlo — naam, photo, tafseel','Edit group — name, photo, description'],
['Room badlo — naam, photo, tafseel','Edit room — name, photo, description'],
['Log add karo','Add people'],['Kisi ko is room mein shamil karo','Add someone to this room'],
['Saari chat delete karo (sab ke liye)','Delete all chat (for everyone)'],
['Chat delete karo?','Delete chat?'],['Chat delete karo','Delete chat'],['Chat saaf karo?','Clear chat?'],['Chat saaf karo','Clear chat'],
['Block Karo','Block'],['Video ki report','Video analytics'],['Meri videos kitni chali','How my videos are doing'],['Kul views','Total views'],['Kul likes','Total likes'],['Kul comments','Total comments'],['Sab se zyada chali video','Top videos'],['Abhi koi video nahi lagayi','No videos posted yet'],['Report ban rahi hai…','Building your report…'],['Dost khatam karo','Unfriend'],['Dosti khatam ho gayi','Unfriended'],['Dosti khatam karo?','Unfriend?'],['Haan, dosti khatam karo','Yes, unfriend'],['Block karo','Block'],['Unblock Karo','Unblock'],['Mute karo','Mute'],
['Report karo','Report'],['Pin karo (upar rakho)','Pin'],['Pin karo','Pin'],
['Repost karo','Repost'],['Repost khatam karo','Remove repost'],['Share karo','Share'],['Link copy karo','Copy link'],
['Photo Badlo','Change photo'],['Wallpaper badlo','Change wallpaper'],['Apni photo lagao','Add your photo'],
['Photo Crop Karo','Crop photo'],['Group Photo Crop Karo','Crop group photo'],
['Comment likho…','Add a comment…'],['Reply bhejo…','Reply…'],['Message bhejo','Message'],
['Naam ya @username dhundo…','Search name or @username…'],['Naam ya @username dhundo','Search name or @username'],
['Naam ya username likho...','Type a name or username...'],['Naam likho','Enter your name'],
['Username se dost dhoondho','Find friends by username'],
['Abhi koi chat nahi hai.','No chats yet.'],['Abhi koi message nahi','No messages yet'],
['Abhi koi dost nahi hai','No friends yet'],['Abhi koi video nahi hai','No videos yet'],
['Abhi koi video nahi lagayi','No videos posted yet'],['Abhi koi video save nahi ki','No saved videos yet'],
['Abhi koi video like nahi ki','No liked videos yet'],['Abhi koi private video nahi hai','No private videos yet'],
['Abhi koi follower nahi hai','No followers yet'],['Abhi kisi ko follow nahi kiya','Not following anyone yet'],
['Abhi koi comment nahi hai.','No comments yet.'],['Pehla comment tum karo!','Be the first to comment!'],
['Koi banda nahi mila','No one found'],['Koi video nahi mili','No videos found'],
['Kuch nahi mila.','Nothing found.'],['Koi block nahi hai','No one is blocked'],
['Koi nayi request nahi hai','No new requests'],['Koi nayi request nahi','No new requests'],
['Requests aayi hain','Requests received'],['nayi request aayi hai','new request received'],
['Dost ban gaya','You are now friends'],['Ab reply kar sakte ho','Now you can reply'],
['ab chat kar sakte ho','now you can chat'],
['Status delete ho gaya','Status deleted'],['Saare status delete ho gaye','All statuses deleted'],
['Saare status delete karo?','Delete all statuses?'],
['Abhi kisi ne nahi dekha. Status 24 ghante rahega.','No views yet. Status stays for 24 hours.'],
['Abhi kisi ne like nahi kiya.','No likes yet.'],['Dekhne walon ki list','Viewers'],
['likes tumhare status par','likes on your status'],
['Video bhej rahe hain','Sending video'],['Photo bhej rahe hain','Sending photo'],
['Voice bhej rahe hain','Sending voice'],['Video bheji hai','Video sent'],['Photo bheji hai','Photo sent'],
['Voice message bheja hai','Voice message sent'],['Sticker bheja hai','Sticker sent'],
['Video upload ho rahi hai','Uploading video'],['Photo upload ho rahi hai','Uploading photo'],
['Status upload ho raha hai','Uploading status'],['Video download ho rahi hai','Downloading video'],
['Photo download ho rahi hai','Downloading photo'],
['Dobara bhejo','Send again'],['dobara try karo','try again'],['Dobara try karo','Try again'],
['Copy ho gaya','Copied'],['Link copy ho gaya','Link copied'],['Profile link copy ho gaya, dost ko bhejo','Profile link copied, send it to a friend'],
['Profile save ho gayi','Profile saved'],['Setting save ho gayi','Setting saved'],
['Block ho gaya','Blocked'],['Unblock ho gaya','Unblocked'],['Mute ho gaya','Muted'],['Mute hat gaya','Unmuted'],
['Chat mute ho gayi','Chat muted'],['Room mute ho gaya','Room muted'],['Room unmute ho gaya','Room unmuted'],
['Message delete ho gaya (sab ke liye)','Message deleted for everyone'],['Message delete ho gaya','Message deleted'],
['Chat delete ho gayi','Chat deleted'],['Chat saaf ho gayi','Chat cleared'],['Saari chat saaf ho gayi','All chat cleared'],
['Video delete ho gayi','Video deleted'],['Video delete karo?','Delete video?'],
['Ye video sab ke liye delete ho jayegi aur storage se bhi saaf ho jayegi.','This video will be deleted for everyone and removed from storage.'],
['Group ban gaya','Group created'],['Group chhor diya','Left the group'],['Group ka naam likho','Enter a group name'],
['Group badal gaya','Group updated'],['Room badal gaya','Room updated'],['Member add ho gaya','Member added'],
['ban ho gaya','was banned'],['mute ho gaya','was muted'],['nikal diya gaya','was removed'],
['room mein add ho gaya','was added to the room'],['Pabandi hat gayi','Ban removed'],
['Nikale hue log','Removed people'],['Member Add Karo','Add members'],
['Add karne ke liye koi banda nahi hai.','No one to add.'],['Add karne ke liye koi dost baqi nahi hai','No friends left to add'],
['Is room mein app ke saare log pehle se hain. Nikale hue logon ko yahan se wapas add kar sakte ho.','Everyone in the app is already in this room. Removed people can be added back from here.'],
['Online hai','Online'],['abhi abhi','just now'],['minute pehle','minutes ago'],
['ghanta pehle','hour ago'],['ghante pehle','hours ago'],['kal','yesterday'],
['baqi','left'],['khatam honay wala hai','ending soon'],
['Tum','You'],['Dost','Friend'],['dost','friend'],
['Kamai (Monetize)','Earnings (Monetize)'],['Premium jald aa raha hai','Premium coming soon'],
['Logout karo?','Log out?'],['Haan, Logout Karo','Yes, log out'],
['Logout karne ke baad dobara login karna hoga.','You will need to log in again after logging out.'],
['Chats aur dost kahin nahi jayenge.','Your chats and friends will stay.'],
['Khush amdeed GupShup mein!','Welcome to GupShup!'],
['Email aur password likho','Enter email and password'],
['Login nahi hua: email ya password ghalat hai','Login failed: wrong email or password'],
['Account ban gaya, ab Login Karo dabao','Account created, now tap Log in'],
['Google se login hai','Logged in with Google'],['Email aur password se login hai','Logged in with email and password'],
['Password Badlo','Change password'],['Password badal gaya','Password changed'],
['Dono password ek jaise nahi hain','Passwords do not match'],
['Password kam se kam 6 harf ka rakho','Password must be at least 6 characters'],
['Kam se kam 6 harf','At least 6 characters'],
['Ye username pehle se liya hua hai','This username is already taken'],
['Ye username khaali hai','This username is available'],
['Username theek karo','Fix the username'],['Username theek se likho, maslan ali786pk. Naam se bhi dhoondh sakte ho.','Type the username properly, for example ali786pk. You can also search by name.'],
['Apne sheher ka naam likho, maslan Hangu','Type your city name, for example Hangu'],
['Apne sheher ka naam likho','Type your city name'],['Mera Sheher Room','My City Room'],['Sheher Room','City Room'],
['City, Pakistan aur World rooms','City, Pakistan and World rooms'],
['Room info · log dekho','Room info · view people'],
['Awaaz band/chalu','Mute/unmute'],['Awaaz ke saath chalao','Play with sound'],
['Profile dekho','View profile'],['Mera profile kholo','Open my profile'],
['Like karo','Like'],['Aur emoji','More emoji'],['Emoji Chuno','Choose emoji'],
['Voice pause karo','Pause voice'],['Voice band karo','Stop voice'],
['Call band karo','End call'],['Call reject karo','Decline call'],
['Banda online nahi lag raha — notification bhej di hai','They seem offline — notification sent'],
['Ringing…','Ringing…'],['jawab nahi mila','no answer'],
['Photo ya video bhejo','Send photo or video'],['Photo ya video chuno','Choose photo or video'],
['Pehle video chuno','Choose a video first'],
['Video 50MB se bari hai. Choti video chuno','Video is over 50MB. Choose a smaller video'],
['Video bohat bari hai (100MB se zyada). Choti video chuno','Video is too large (over 100MB). Choose a smaller video'],
['Video bohat bari hai (50MB se zyada). Choti ya halki video chuno','Video is too large (over 50MB). Choose a smaller video'],
['Photo bohat bari hai. Choti photo chuno','Photo is too large. Choose a smaller photo'],
['Ye photo nahi hai. Gallery se koi photo chuno','This is not a photo. Choose a photo from the gallery'],
['Ye video is phone par nahi khuli. MP4 wali try karo','This video did not open on this phone. Try an MP4'],
['Ye video is phone par nahi khuli. MP4 wali video try karo','This video did not open on this phone. Try an MP4 video'],
['Is video par comments band hain','Comments are off for this video'],
['Is video par comments band hain.','Comments are off for this video.'],
['Log comment kar saken','Allow comments'],
['ne repost kiya','reposted'],['GupShup par ye video dekho','Watch this video on GupShup'],
['GupShup par mujhe follow karo','Follow me on GupShup'],['GupShup par dekho','Watch on GupShup'],
['Mazay ki videos','Fun videos'],['Abhi trending nahi hai','Nothing trending yet'],
['Pehli video #hashtag ke saath lagao, woh yahan chamkegi','Post the first video with a #hashtag, it will shine here'],
['Search saaf karo','Clear search'],['Dusra naam likh kar dekho.','Try a different name.'],
['Naam ya @username theek likh kar dekho.','Check the name or @username and try again.'],
['Dusra lafz likh kar dekho, ya trending hashtag dabao.','Try another word, or tap a trending hashtag.'],
['For You mein video dekho aur pasand aaye to + daba kar follow kar lo.','Watch videos in For You and tap + to follow people you like.'],
['Videos mein pasand aane wale bande ko follow karo, woh yahan dikhega.','Follow people from Videos and they will show here.'],
['Jab log follow karenge, woh yahan dikhenge.','When people follow you, they will show here.'],
['Jaise hi log GupShup par account banayenge, woh yahan nazar aayenge.','As soon as people create accounts on GupShup, they will appear here.'],
['Pehli video tum lagao! Upar + dabao, gallery se video chuno.','Post the first video! Tap + above and choose a video from the gallery.'],
['Upar username likh kar dost dhoondho','Search a username above to find friends'],
['aur friend request bhejo.','and send a friend request.'],
['Group ke liye pehle dost banao.','Add friends first to make a group.'],
['Username se dost dhoondh kar request bhejo.','Find friends by username and send a request.'],
['Pehla salaam tum karo','Say the first hello'],
['Request accept hone par hi private chat khulegi.','Private chat opens only after the request is accepted.'],
['Kisi ka number ya email nahi dikhta.','No one\u2019s number or email is shown.'],
['Dost banao — request aayi hai','Add friend — request received'],
['Dost banao, phir reply karo','Add friend to reply'],
['Ye banda request nahi leta','This person does not accept requests'],
['Ye banda friend request nahi leta','This person does not accept friend requests'],
['Request pehle se bheji hui hai','Request already sent'],['Request wapas le li','Request cancelled'],
['Request nahi gayi, dobara try karo','Request not sent, try again'],
['Follow nahi hua, dobara try karo','Could not follow, try again'],
['Follow khatam nahi hua','Could not unfollow'],
['Like nahi hua, dobara try karo','Could not like, try again'],
['Save nahi hua, dobara try karo','Could not save, try again'],['Save khatam nahi hua','Could not unsave'],
['Repost nahi hua, dobara try karo','Could not repost, try again'],['Repost khatam nahi hua','Could not remove repost'],
['Share nahi hua, dobara try karo','Could not share, try again'],
['Comment ho gaya','Comment posted'],['Comment nahi gaya, dobara try karo','Comment not sent, try again'],
['Video post ho gayi','Video posted'],['Video post nahi hui, dobara try karo','Video not posted, try again'],
['Status nahi laga, dobara try karo','Status not posted, try again'],
['Status privacy save ho gayi','Status privacy saved'],
['Video nahi gayi','Video not sent'],['Photo nahi gayi','Photo not sent'],['Voice nahi gayi','Voice not sent'],
['Message nahi gaya','Message not sent'],
['Kaam nahi hua, dobara try karo','It did not work, try again'],
['Upload nahi hua, dobara try karo','Upload failed, try again'],
['Tayyar ho raha hai…','Preparing…'],['Bhej raha hai…','Sending…'],['Delete ho raha hai…','Deleting…'],
['Badal raha hai…','Updating…'],['Connect ho rahi hai…','Connecting…'],['Check ho raha hai…','Checking…'],
['Chats ikathi ho rahi hain…','Collecting chats…'],['Cover lag raha hai','Setting cover'],
['Photo lag rahi hai…','Setting photo…'],['aa rahi hai…','coming…'],
['Notification ki haalat','Notification status'],['Notification Test Karo','Test notification'],
['Notification ON hai — app band ho to bhi message ki khabar milegi','Notifications are ON — you will get message alerts even when the app is closed'],
['Message ki notification chahiye?','Want message notifications?'],
['Notification band hai','Notifications are off'],['On Karo','Turn on'],
['App band ho to bhi notification','Notifications when app is closed'],
['Notification mein message bhi dikhe','Show message in notification'],
['Koi awaaz nahi','No sound'],['Vibration nahi','No vibration'],
['Tez (Default)','Loud (Default)'],['Dil ki dharkan','Heartbeat'],
['Enter se message bhejo','Send with Enter'],['Keyboard ka enter dabane par send ho','Send when Enter is pressed'],
['Message ke harf kitne bare hon','Message text size'],
['App ka rang','App colour'],['Cache saaf ho gaya','Cache cleared'],
['Chats download ho gayi','Chats downloaded'],['Meri Chats Download Karo','Download my chats'],
['Download karo','Download'],['Download ho gaya','Downloaded'],
['Haan, Account Delete Karo','Yes, delete account'],['Account delete ho gaya','Account deleted'],
['Pehle DELETE likho','Type DELETE first'],
['Seen kar liya','Seen'],['Ja raha hai','Sending'],['Nahi gaya, tap karke dobara bhejo','Not sent, tap to send again'],
['Bhej diya, banda offline hai','Sent, they are offline'],['Pohanch gaya, banda online hai','Delivered, they are online'],
['Block hai','Blocked'],['log block hain','people blocked'],
['Online hona aur aakhri dafa kab aaye','Online status and last seen'],
['Tumhari photo kaun dekh sakta hai','Who can see your photo'],
['Tumhara about kaun dekh sakta hai','Who can see your about'],
['Request kaun bhej sakta hai','Who can send requests'],
['Group mein kaun add kar sakta hai','Who can add to groups'],
['Group ke naye message','New group messages'],['Private chat ke naye message','New private messages'],
['Koi dost banne ki request bheje to khabar mile','Get notified about friend requests'],
['Read receipts (neelay tick)','Read receipts (blue ticks)'],
['Private videos sirf khud ko dikhti hain','Private videos are only visible to you'],
['Status par reply','Reply to status'],['Tumhein mention kiya','Mentioned you'],
['Tumhein mute kiya gaya hai','You have been muted'],
['Tumhein is room se nikala gaya hai','You were removed from this room'],
['Tumhein yahan se nikala gaya hai','You were removed from here'],
['Asal message nahi mila — purana ya delete ho gaya hai','Original message not found — it is old or deleted'],
['Reply band karo','Cancel reply'],
['Ungli se photo hilao · do ungliyon se bara/chota karo','Drag the photo · pinch to zoom'],
['Jitna hissa frame mein hai wohi wallpaper lagega. Phir Done dabao','The part in the frame becomes the wallpaper. Then tap Done'],
['Gallery se koi bhi photo chuno, crop karo, Done phir Save dabao','Choose any photo from the gallery, crop it, tap Done then Save'],
['Photo badalne ke liye dabao, phir crop karke Done aur Save karo','Tap to change photo, then crop and tap Done and Save'],
['Photo tayyar hai, Save Karo dabao','Photo ready, tap Save'],['Save Karo','Save'],
['Meri photo lagi hui hai','My photo is set'],['Photo hata di, Rainbow design lag gaya','Photo removed, Rainbow design set'],
['Sirf home screen ke peeche apni photo ya mazay wala design','Your photo or a fun design behind the home screen only'],
['Sirf chatting screen ke peeche, home se bilkul alag','Behind the chat screen only, separate from home'],
['Saari awaazein sun kar pasand ki chuno','Listen to all sounds and pick your favourite'],
['Phone kaisa vibrate kare','How the phone vibrates'],
['Tap karo, phone vibrate karke dikhayega aur wohi select ho jayega.','Tap one, the phone will vibrate and that pattern will be selected.'],
['Message aane par phone vibrate kare','Vibrate when a message arrives'],
['Notification ki awaaz baje','Play notification sound'],
['Message aaye to phone par awaaz ke saath notification aaye, app band ho tab bhi. Pehli dafa ijazat mangega','Get a notification with sound when a message arrives, even when the app is closed. It will ask permission the first time'],
['App ke sab logon ko status show hoga, dost ho ya na ho','Everyone in the app will see your status, friend or not'],
['Sirf doston ko status show hoga','Only friends will see your status'],
['Sirf chune hue doston ko status show hoga','Only selected friends will see your status'],
['Status koi nahi dekhega','No one will see your status'],
['Sab ko show hoga, jin logon ko chuno ge woh nahi dekhenge','Shown to everyone except the people you choose'],
['Everyone · Sab log','Everyone'],['My friends · Sirf dost','My friends'],['Nobody · Koi nahi','Nobody'],
['Kin logon ko chhupana hai?','Hide from whom?'],['kis kis ko dikhana hai','who should see it'],
['Kam se kam ek banda chuno jis ko status dikhana hai','Choose at least one person to show your status to'],
['Kam se kam ek banda chuno jis se status chhupana hai','Choose at least one person to hide your status from'],
['dost chune','friends selected'],['log chune','people selected'],['logon ko chhupa hai','people hidden'],
['Abhi',''],['aur chahiye','more needed'],['Poora ho gaya','Completed'],
['Mubarak! Tumhara channel monetize ho gaya','Congratulations! Your channel is monetized'],
['10,000 followers + 10 lakh likes par channel monetize hoga','Channel monetizes at 10,000 followers + 1,000,000 likes'],
['GupShup install ho gayi  Home screen se kholo','GupShup installed. Open it from your home screen'],
['GupShup pehle se install hai','GupShup is already installed'],
['Install ruk gaya. Jab chaho Download button daba lena','Install paused. Tap Download whenever you like'],
['Nayi screen mein khul gaya, wahan se save kar lo','Opened in a new screen, save it from there'],
['Poori screen is phone par nahi khuli','Full screen did not open on this phone'],
['Crop nahi khula, photo dobara chuno','Crop did not open, choose the photo again'],
['Photo nahi khuli. Dusri photo try karo','Photo did not open. Try another photo'],
['Ye photo nahi laga sakte','This photo cannot be set'],
['Photo save nahi hui, dobara try karo','Photo not saved, try again'],
['Photo save nahi hui, chhoti photo try karo','Photo not saved, try a smaller photo'],
['Draft save ho gaya  Baad mein yahin se milega','Draft saved. You will find it here later'],
['Draft save nahi hua','Draft not saved'],
['Voice bohat choti hai, mic daba kar bolo','Voice is too short, hold the mic and speak'],
['Is phone par voice note record nahi ho sakta','Voice notes cannot be recorded on this phone'],
['Voice record nahi hui, dobara try karo','Voice not recorded, try again'],
['Call sirf dost ko hoti hai. Pehle dost banao','Calls are only for friends. Add them as a friend first'],
['Call sirf dost ki private chat se hoti hai','Calls start from a friend\u2019s private chat'],
['Banda online nahi hai, call nahi lagi','They are offline, call did not connect'],
['Banda pehle se call par hai','They are already on a call'],
['Call nahi lagi, dobara try karo','Call did not connect, try again'],
['Call kat gayi, network kamzor hai','Call dropped, weak network'],
['Call khatam ho gayi','Call ended'],['Call reject ho gayi','Call declined'],
['Jawab nahi mila','No answer'],['Pehle se call chal rahi hai','A call is already in progress'],
['Ye banda blocked hai, call nahi ho sakti','This person is blocked, calls are not possible'],
['Camera nahi ghuma, dobara try karo','Camera did not switch, try again'],
['Awaaz phone ke speaker se aa rahi hai  Volume button se tez karo','Sound is coming from the phone speaker. Use the volume button to make it louder'],
['Emoji reaction jald aa raha hai','Emoji reactions coming soon'],
['Like wala option jald aa raha hai','Likes coming soon'],
['Comment like wala option jald aa raha hai','Comment likes coming soon'],
['Dost kaise banayen?','How do I add friends?'],
['Google login kaise hoga?','How does Google login work?'],
['App band ho to notification aayegi?','Will notifications come when the app is closed?'],
['Koi tang kare to kya karoon?','What if someone bothers me?'],
['Us ki profile khol kar Block aur Report karo. Block ke baad woh tumhein message nahi kar sakega.','Open their profile and Block and Report them. After blocking, they cannot message you.'],
['Sab chats','All chats'],['Sab Log — GupShup par','Everyone — on GupShup'],
['Log','People'],['Naam: message','Name: message'],
['par photo poori screen par lag gayi','photo set full screen'],
['lag gaya','set'],['GB jagah mili hai','GB space available'],
['Backup nahi bana, dobara try karo','Backup failed, try again'],
['Check nahi ho saka — Test dabao','Could not check — tap Test'],
['Ijazat hai lekin subscription nahi bani — Test dabao, ban jayegi','Permission given but subscription not created — tap Test'],
['Phone par on hai lekin server par save nahi — Test dabao','On in the phone but not saved on server — tap Test'],
['Notification on ho gayi  App band ho to bhi message ki khabar milegi','Notifications on. You will get alerts even when the app is closed'],
['Notification save nahi hui. Internet check karke dobara try karo','Notification not saved. Check internet and try again'],
['Jawab bhej diya','Reply sent'],['Jawab nahi gaya, chat khol kar bhejo','Reply not sent, open the chat to send'],
['Notification wala jawab bhej diya','Notification reply sent'],
['Test notification — asal message par neeche Reply likh kar wahin se jawab jayega','Test notification — on a real message, reply right from here'],
['Ye test notification thi — asal message par Reply wahin se chala jayega','This was a test notification — replies go from real messages'],
['Add wala control abhi on ho raha hai, thodi dair mein try karo','Add control is turning on, try again shortly'],
['Owner control abhi on ho raha hai, thodi dair mein try karo','Owner control is turning on, try again shortly'],
['Pin wala control abhi on ho raha hai, thodi der baad try karo','Pin control is turning on, try again shortly'],
['Message pin ho gaya — sab ko room ke upar dikhega','Message pinned — everyone will see it at the top of the room'],
['Saaf karo','Clear'],['Haan, delete karo','Yes, delete'],['Haan, saaf karo','Yes, clear'],
['Haan, saare delete karo','Yes, delete all'],['Haan, sab delete karo','Yes, delete all'],
['Is qisam ka koi group nahi hai.','No groups of this type.'],
['Abhi koi group nahi — upar se pehla group banao.','No groups yet — create the first one above.'],
['Is username ka koi banda nahi mila','No one found with this username'],
['Ab tum','You are now in'],['Room mein ho','Room'],
['videos hat jayengi, sab ke liye. Wapas nahi aayengi.','videos will be removed for everyone. They will not come back.'],
['wali chat tumhari list se delete ho jayegi. Tumhare bheje hue message bhi delete ho jayenge.','chat will be deleted from your list. Messages you sent will also be deleted.'],
['ke saare message sab ke liye','all messages for everyone'],
['delete ho jayenge. Ye wapas nahi aayenge.','will be deleted. They will not come back.'],
['Is chat ke purane message sirf tumhari screen se saaf ho jayenge. Dusre bande ke paas woh rahenge, aur chat tumhari list mein rahegi.','Old messages in this chat will be cleared only from your screen. The other person will still have them, and the chat stays in your list.'],
['Mute karo to is room ki notification nahi aayegi','Mute to stop notifications from this room'],
['Mute karo (message nahi bhej sakega)','Mute (they cannot send messages)'],
['Kick karo (nikalo)','Kick (remove)'],['Ban karo (hamesha ke liye)','Ban (forever)'],
['Wapas aane do (unban)','Allow back (unban)'],
['Ye message delete karo','Delete this message'],
['Tum ne abhi kisi ko follow nahi kiya','You have not followed anyone yet'],
['Tumhari following list chhupi hui hai — setting badlo','Your following list is hidden — change the setting'],
['On karo to koi nahi dekh sakega tum kin logon ko follow karte ho. Followers ki list aur ginti sab ko dikhegi','Turn on so no one can see who you follow. Your followers list and count stay visible'],
['Band karo to na dusre ko tumhare neelay (seen wale) tick dikhenge, na tumhein unke','Turn off and neither side sees blue seen ticks'],
['Photo khud load ho jaye. Band karo to photo tap karne par khulegi','Photos load automatically. Turn off to open photos on tap'],
['Sab log baat kar sakte hain','Everyone can chat'],
['maloom nahi','unknown'],['Cancel karo','Cancel'],
['Google login abhi on nahi hua, email se login kar lo','Google login is not on yet, log in with email'],
['Google login nahi hua, email se login kar lo','Google login failed, log in with email'],
['Email likho aur password kam se kam 6 harf ka rakho','Enter email and a password of at least 6 characters'],
['URL aur key dono dalo','Enter both URL and key'],
['Username kam se kam 8 harf ka ho','Username must be at least 8 characters'],
['Sirf choti abc, 123 aur _ chalega','Only lowercase letters, numbers and _ allowed'],
['Username mein abc (harf) lazmi hai','Username must contain a letter'],
['Username mein 123 (number) lazmi hai','Username must contain a number'],
['Account delete nahi hua','Account not deleted'],['Password nahi badla','Password not changed'],
['Delete nahi hui','Not deleted'],
['Mic band hai. Phone Settings mein GupShup/Chrome ko Mic Allow karo, phir voice direct chalegi','Mic is off. Allow Mic for GupShup/Chrome in phone Settings, then voice will work directly'],
['Mic ki ijazat nahi mili. Browser setting mein Mic Allow karo','Mic permission not given. Allow Mic in browser settings'],
['Mic nahi khula, dobara try karo','Mic did not open, try again'],
['Mic dabate hi recording direct start ho, Allow baar baar na aaye','Recording starts directly when you tap the mic, no repeated Allow'],
['Message aate hi screen ke upar dikhe, band screen par bhi — phone mein ye setting on karo','Show messages at the top of the screen, even on the lock screen — turn this on in your phone'],
['App band ho to bhi awaaz ke saath message ki khabar milegi','Get message alerts with sound even when the app is closed'],
['Phone Settings se GupShup ki notification on karo, warna band app mein message ki khabar nahi milegi','Turn on GupShup notifications in phone Settings, otherwise you will not get alerts when the app is closed'],
['Notification ki ijazat nahi mili. Phone Settings → Apps → GupShup/Chrome → Notifications on karo','Notification permission not given. Turn on Notifications in phone Settings → Apps → GupShup/Chrome'],
['Is browser mein band-app notification nahi chalta. App home screen par install karke Chrome mein kholo','Closed-app notifications do not work in this browser. Install the app on your home screen and open it in Chrome'],
['Is browser mein band-app notification nahi chalta — app install karke kholo','Closed-app notifications do not work in this browser — install the app and open it'],
['Ijazat band hai — Phone Settings → Apps → GupShup/Chrome → Notifications ON karo, phir yahan test karo','Permission is off — turn on Notifications in phone Settings → Apps → GupShup/Chrome, then test here'],
['Ijazat nahi di — neeche Test dabao, ijazat do','Permission not given — tap Test below and allow'],
['Logout karke login screen par "Google Se Login Karo" dabao. Ek dafa login ho jaye to app seedha khulti hai.','Log out and tap "Log in with Google" on the login screen. Once logged in, the app opens directly.'],
['Tumhara account Google se hai, is liye password yahan se nahi badlega. Password badalna ho to apne Google account ki settings se badlo.','Your account uses Google, so the password cannot be changed here. Change it in your Google account settings.'],
['Channel monetize karne ke liye dono shartein poori karo:','Complete both conditions to monetize your channel:'],
['Roz achi videos lagao, doston ko follow karne ko kaho. Shartein poori hote hi ye khud khul jayega, phir Gift aur Live se kamai shuru hogi.','Post good videos daily and ask friends to follow. Once both conditions are met this unlocks automatically, then earnings start from Gifts and Live.'],
['Tumne dono shartein poori kar li hain. Gift aur Live wali kamai jald on hogi, phir yahin tumhari kamai aur Easypaisa/JazzCash se paisay nikalna dikhega.','You have met both conditions. Gift and Live earnings will turn on soon, and your earnings and Easypaisa/JazzCash withdrawals will show here.'],
['Upar add wale button se username (ID) likh kar dost dhoondho aur friend request bhejo. Woh Accept kare to hi private chat khulegi.','Use the add button above, type a username (ID) to find friends and send a request. Private chat opens only after they accept.'],
['Jin logon ko tick karo ge, unhein tumhara status nahi dikhega. Baaki sab ko dikhega.','People you tick will not see your status. Everyone else will.'],
['Sirf jin doston ko tick karo ge, unhi ko tumhara status show hoga. Baaki kisi ko nahi.','Only the friends you tick will see your status. No one else.'],
['Abhi:','Current:'],['Jo chuno ge, status sirf unhi ko show hoga.','Your status will show only to those you choose.'],
['Baaki sab ne like bhi kiya hai.','Everyone else liked it too.'],
['Dekhne walon ki list abhi on nahi hui.','The viewers list is not on yet.'],
['Like wala option jald aa raha hai.','Likes coming soon.'],
['Koi banda nahi mila.','No one found.'],
['Video status kaun dekh sakta hai','Who can see your video status'],
['Chhupayi chats kholo','Open hidden chats'],
['Voice message','Voice message'],['Blocked contacts','Blocked contacts'],
['Koi awaaz nahi','No sound'],
['Dost add karo','Add friend'],['Phone ki home screen par GupShup lagao','Add GupShup to your home screen'],
['Samajh Gaya','Got it'],['GupShup mein khush amdeed','Welcome to GupShup'],
['Doston se chat karo, status lagao, apne sheher se juro','Chat with friends, post status, connect with your city'],
['Google Se Login Karo','Log in with Google'],['ya email se','or with email'],['Login Karo','Log in'],
['Naya Account Banao','Create new account'],
['Ek dafa login karo, phir app seedha khulegi.','Log in once, then the app opens directly.'],
['Sirf naam aur username dikhega, number nahi','Only your name and username are shown, not your number'],
['Apni profile banao','Create your profile'],['Tumhara naam','Your name'],
['Username (8+ harf, abc + 123 lazmi)','Username (8+ characters, letters + numbers required)'],
['Sheher (tum khud apne sheher ke room mein add ho jaoge)','City (you will be added to your city room)'],
['Photo (chaaho to)','Photo (optional)'],['Photo Lagao','Add photo'],['Photo Badlo','Change photo'],
['Account Tayyar Karo','Create account'],['Lagao','Apply'],
['Ungli se photo ghumao · do ungliyon se bara/chota karo','Drag the photo · pinch to zoom'],
['Profile mein aisi dikhegi','This is how it will look on your profile'],
['Photo ghumao','Rotate photo'],
['Upar right side par','At the top right, tap the'],['(teen nuqte) wala menu dabao','(three dots) menu'],
['ya','or'],['chuno','choose'],['GupShup ka icon home screen par aa jayega','The GupShup icon will appear on your home screen'],
['Neeche','Below, tap the'],['wala button dabao (chaukor dabba, upar teer)','button (square with an arrow)'],
['App phone ki home screen par lag jayegi. Phir icon dabate hi seedha khulegi.','The app will be added to your home screen. Tap the icon to open it directly.'],
['iPhone par:','On iPhone:'],['Android par:','On Android:'],['Android (Chrome) par:','On Android (Chrome):'],
['Agar "Install app" nazar na aaye to pehle page ko Chrome mein kholo, phir yehi tareeqa karo.','If you do not see "Install app", open this page in Chrome first, then follow the same steps.'],
['App tayyar hai. Asal chat ke liye Supabase ki free keys lagani hain.','The app is ready. Free Supabase keys are needed for real chat.'],
['Keys Lagao Aur App Chalao','Save keys and start'],
['GupShup App Download Karo','Download GupShup App'],['Caption likho…','Add a caption…'],['Caption likho','Add a caption'],
['last seen aaj','last seen today'],[' aaj ',' today '],['Message likho...','Message'],['Message likho…','Message'],['Jawab likho…','Reply…'],['Naam ya username (ID) likho...','Name or username (ID)...'],
['Online hai','Online'],['Kal','Yesterday'],['Status upload cancel karo','Cancel status upload'],['Upload cancel karo','Cancel upload'],
['Reject kar di','Rejected'],['Request reject kar di','Request rejected'],['Request Bheji Hai','Request sent'],['Friend request bhej di','Friend request sent'],
['Friend request pehle se bheji hui hai','Friend request already sent'],['Accept kare to chat khulegi','Chat opens when they accept'],
['Abhi koi user nahi','No users yet'],['Koi nahi mila','No one found'],['Bhej di','Sent'],['Report bhej di, shukriya','Report sent, thank you'],
['Contact dekho','View contact'],['Copy nahi hua, dobara try karo','Copy failed, try again'],['Voice nahi chali, dobara try karo','Voice did not play, try again'],
['Call kaise hogi?','How do calls work?'],['Google se login kaise hoga?','How does Google login work?'],
['Group badlo (naam/photo)','Edit group (name/photo)'],['Room badlo (naam/photo)','Edit room (name/photo)'],
['Group photo tayyar hai','Group photo ready'],['GupShup par mera status dekho','See my status on GupShup'],
['Saari chat delete karo?','Delete all chat?'],['Sirf doston ke liye hai','Friends only'],['Video upload karo','Upload video'],
['Awaaz phone ke speaker se aa rahi hai','Sound is coming from the phone speaker'],['Volume button se tez karo','Use the volume button to make it louder'],
['Band-app notification band kar di','Closed-app notifications turned off'],['Call connect nahi hui. WiFi par try karo','Call did not connect. Try on WiFi'],
['mobile data par kabhi kabhi nahi lagti','sometimes it does not connect on mobile data'],
['Camera/mic ki ijazat nahi mili. Browser setting mein Camera aur Mic Allow karo','Camera/mic permission denied. Allow Camera and Mic in browser settings'],
['Is phone/browser par call nahi ho sakti','Calls are not possible on this phone/browser'],
['Koi tumhara status like kare to khabar mile','Get notified when someone likes your status'],
['Message nahi gaya','Message did not send'],['Voice nahi gayi','Voice did not send'],
['tum mute ya nikale hue ho sakte ho','you may be muted or removed'],
['Banda online hai, us ke phone par ghanti baj rahi hai','They are online, their phone is ringing'],
['Ye photo nahi khuli. Dusri photo try karo','This photo did not open. Try another photo'],['JPG ya PNG wali','use a JPG or PNG one'],
['Ye video nahi bhej sakte','This video cannot be sent'],['nahi bhej sakte, woh chhor di','cannot be sent, skipped'],
['ke <b>saare message sab ke liye</b> delete ho jayenge. Ye wapas nahi aayenge.','<b>all messages for everyone</b> will be deleted. This cannot be undone.'],
['Tumhara account <b>Google</b> se hai, is liye password yahan se nahi badlega. Password badalna ho to apne Google account ki settings se badlo.','Your account uses <b>Google</b>, so the password cannot be changed here. Change it in your Google account settings.'],
['Description (chaaho to)','Description (optional)'],['Kal match hai kya?','Any plans?'],['Mera profile kholo','Open my profile'],
['Premium jald aa raha hai','Premium is coming soon'],['Kamai (Monetize)','Monetize'],['Videos Lagao','Post videos'],
['Naya message aaya hai','New message'],['Naya message','New message'],['Video chalao','Play video'],
['URL aur key dono dalo','Enter both URL and key'],['tumhein friend request bheji hai','sent you a friend request'],
['ne tumhein',''],['App version','App version'],
['Suno','Listen'],['Voice suno','Play voice'],['Photo kholo','Open photo'],['Group photo lagao','Add group photo'],
['Awaaz band ya on','Mute or unmute'],['Camera band/chalu','Camera on/off'],['Following list private hai','Following list is private'],
['ne apni following list chhupa rakhi hai. Followers upar wale tab mein dekh sakte ho.','has hidden their following list. You can see followers in the tab above.'],
['Jis awaaz par tap karo ge woh bajegi aur wohi select ho jayegi. Jo pasand aaye wohi rakho.','Tap a sound to hear it and select it. Keep the one you like.'],
['Note: app khuli ya background mein ho to yehi awaaz bajegi. App poori band ho to awaaz phone khud deta hai, woh phone ki notification setting se badalti hai — vibration ka andaaz phir bhi tumhara chuna hua hoga.','Note: this sound plays while the app is open or in the background. When the app is fully closed, the phone plays its own sound from its notification settings — your chosen vibration pattern still applies.'],
['Saari awaazein sun kar pasand ki chuno','Listen to all sounds and pick your favourite'],
['Note: ye settings app ke andar sab par lagti hain. Photo ka purana link kisi ke paas ho to woh link se khul sakta hai.','Note: these settings apply inside the app. If someone already has an old photo link, it may still open.'],
['Apni saari private aur group chats ek file mein download kar lo, apne paas mehfooz rakhne ke liye. Room chats is backup mein shamil nahi hain.','Download all your private and group chats in one file to keep them safe.'],
['Meri Chats Download Karo','Download my chats'],['Hisab ho raha hai…','Calculating…'],['Cache saaf karo','Clear cache'],
['Phone mein save app ki purani files saaf ho jayengi. Chats aur account ko kuch nahi hoga.','Old app files saved on this phone will be cleared. Your chats and account are safe.'],
['Is Phone Ka Cache Saaf Karo','Clear cache on this phone'],
['Chats aur photos server par save hote hain. Status 24 ghante baad khud hat jata hai, videos rehti hain jab tak tum khud delete na karo.','Chats and photos are saved on the server (free plan): 500 MB database, 1 GB files.'],
['Photo khud load ho jaye. Band karo to photo tap karne par khulegi','Photos load automatically. Turn off to open photos only when tapped'],
['Ye HEIC photo is phone par nahi khulti. Gallery mein screenshot le kar woh photo lagao, ya JPG/PNG wali chuno','This HEIC photo does not open on this phone. Take a screenshot in the gallery and use that, or choose a JPG/PNG photo'],
['par aisi lagegi.','will look like this.'],['Theek hai to Save dabao, warna wapas crop karo','Tap Save if it looks right, or crop again'],
['Ye photo','This photo'],['Sab se tez aur zor ki awaaz — door rakha phone bhi sunai de','Loudest and strongest sound — hear it even from far'],
['Naram, meethi, saaf — GupShup ki pehchan','Soft, sweet and clear — the GupShup sound'],['Chhota sa pop','A small pop'],
['Ghanti jaisi goonj','Bell-like ring'],['Upar jaati seeti','Rising whistle'],['Chamakti hui halki dhun','Bright soft tune'],
['Tez (Default)','Loud (Default)'],
/* v104 audit: jo Roman Urdu English mode mein reh gaya tha */
['Dekha + Like kiya','Viewed + liked'],['Sirf dekha','Viewed only'],
['Like wala option jald aa raha hai.','Likes are coming soon.'],
['Like wala option jald aa raha hai','Likes are coming soon'],
['GupShup par mera status dekho','See my status on GupShup'],
['ne tumhara status like kiya','liked your status'],
['ne tumhari friend request accept kar li','accepted your friend request'],
['ne tumhein friend request bheji hai','sent you a friend request'],
['Apna sheher khud likho','Type your own city'],
['Apne sheher ka naam likho, maslan Hangu','Type your city name, for example Hangu'],
['Dost Add Karo','Add friend'],['ID se dhoondho, request bhejo, dost banao','Search by ID, send a request, make friends'],
['Naam ya username (ID) likho...','Name or username (ID)...'],
['Group ka naam rakho','Name your group'],['Group photo lagao','Add group photo'],
['Group ka naam','Group name'],['Cricket Dost','Cricket Friends'],
['Description (chaaho to)','Description (optional)'],['Kal match hai kya?','Match tomorrow?'],
['Rang','Colour'],['dost add honge','friends will be added'],['Group Banao','Create group'],
['Abhi koi hashtag nahi hai','No hashtags yet'],
['Video lagate waqt caption mein #hashtag likho, woh yahan aayega.','Add a #hashtag in your caption when posting, it will show here.'],
['Sab saaf karo','Clear all'],['Hatao','Remove'],['asal awaaz','original sound'],
['Tumhare followers ko ye video dikhegi','Your followers will see this video'],
['Post karo','Post'],['Cover chuno','Choose cover'],
['Caption likho… #hashtag @dost','Write a caption… #hashtag @friend'],
['Dost tag karo','Tag friends'],['Tag hatao','Remove tag'],
['Kon dekh sakta hai','Who can watch'],['Log comment kar saken','People can comment'],
['Post karne se video upload ho jayegi aur tumhari profile par rahegi.','Posting will upload the video and it will stay on your profile.'],
['Slider ghumao, jo frame pasand aaye wohi cover hoga','Move the slider, the frame you like will be the cover'],
['Ye cover rakho','Use this cover'],
['Kin logon ko chhupana hai?','Hide from whom?'],['Naam ya username likho...','Name or username...'],
['Koi banda nahi mila','No one found'],['Peeche','Back'],
['App ke sab logon ko status show hoga, dost ho ya na ho','Everyone in the app will see your status, friend or not'],
['Sirf doston ko status show hoga','Only friends will see your status'],
['Sirf chune hue doston ko status show hoga','Only selected friends will see your status'],
['Sab ko show hoga, jin logon ko chuno ge woh nahi dekhenge','Everyone will see it, except the people you choose'],
['Status koi nahi dekhega','No one will see your status'],
['Jo chuno ge, status sirf unhi ko show hoga.','Your status will show only to the people you choose.'],
['Kamai','Earnings'],['Poora ho gaya','Complete'],['aur chahiye','more needed'],
['Mubarak! Tumhara channel monetize ho gaya','Congratulations! Your channel is monetized'],
['10,000 followers + 10 lakh likes par channel monetize hoga','Your channel monetizes at 10,000 followers + 1 million likes'],
['Khula','Unlocked'],
['Bohat halki, raat ke liye','Very soft, for the night'],['Koi awaaz nahi','No sound'],
['Sirf notification, awaaz band','Notification only, sound off'],
['Do chhoti, ek lambi','Two short, one long'],
['Sab se zor ki vibration — side rakha phone bhi hil jaye','Strongest vibration — even a phone kept aside will shake'],
['Do barabar jhatke','Two equal buzzes'],['Ek halka sa jhatka','One light buzz'],
['Ek lambi vibration','One long vibration'],['Dil ki dharkan','Heartbeat'],
['Dharkan jaisa andaaz','Heartbeat pattern'],['Vibration nahi','No vibration'],
['Phone vibrate nahi karega','Phone will not vibrate'],
['Piano ke teen sur','Three piano notes'],['Lakdi jaisi meethi thap','Sweet wooden tap'],
['Game jaisi digital beep','Digital game-like beep'],['Halka','Light'],['Lamba','Long'],
['Naam','Name'],['Username (8+ harf, abc + 123)','Username (8+ characters, abc + 123)'],
['Assalamualaikum!','Hello!'],
['Sheher (badloge to naye sheher ke room mein chale jaoge)','City (changing it moves you to the new city room)'],
['Photo badlo','Change photo'],['Photo Chuno aur Crop Karo','Choose photo and crop'],
['Save Karo','Save'],['Login ka tareeqa','Login method'],
['Google se login hai','Logged in with Google'],['Email aur password se login hai','Logged in with email and password'],
['Tumhara account Google se hai, is liye password yahan se nahi badlega. Password badalna ho to apne Google account ki settings se badlo.','Your account is with Google, so the password cannot be changed here. To change it, use your Google account settings.'],
['Naya password dobara likho','Type the new password again'],['Naya password','New password'],
['Kam se kam 6 harf','At least 6 characters'],['Dobara wahi password','Same password again'],
['Password Badlo','Change password'],
['Account delete karne se tumhari profile, photo, status aur dost khatam ho jayenge aur tum sab ki list se ghayab ho jaoge. Jo chats dusron ke paas hain woh unke paas reh sakti hain.','Deleting your account removes your profile, photo, status and friends, and you disappear from everyone’s list. Chats other people have may stay with them.'],
['Mera Account Delete Karo','Delete my account'],
['Tumhari photo kaun dekh sakta hai','Who can see your photo'],
['Tumhara about kaun dekh sakta hai','Who can see your about'],
['Video status kaun dekh sakta hai','Who can see your video status'],
['Following list hide karo','Hide following list'],
['On karo to koi nahi dekh sakega tum kin logon ko follow karte ho. Followers ki list aur ginti sab ko dikhegi','Turn on so no one can see who you follow. Your followers list and count stay visible to everyone'],
['Request kaun bhej sakta hai','Who can send you requests'],
['Group mein kaun add kar sakta hai','Who can add you to groups'],
['Read receipts (neelay tick)','Read receipts (blue ticks)'],
['Band karo to na dusre ko tumhare neelay (seen wale) tick dikhenge, na tumhein unke','Turn off and neither side sees blue seen ticks'],
['Mic dabate hi recording direct start ho, Allow baar baar na aaye','Recording starts directly when you tap the mic, no repeated Allow'],
['log block hain','people blocked'],['Koi block nahi hai','No one is blocked'],
['Chhupayi chats chat list mein nahi dikhtin. Woh sirf yahan se khulti hain — apna khufiya emoji likho to chhupayi chats saamne aa jayengi.','Hidden chats do not show in the chat list. They open only from here — type your secret emoji and your hidden chats will appear.'],
['Emoji sirf is phone par save hota hai. Yaad rakhna — yehi emoji likhne se chhupayi chats khulti hain.','The emoji is saved only on this phone. Remember it — typing this emoji opens your hidden chats.'],
['Chhupayi chats kholo','Open hidden chats'],['Apna khufiya emoji likho','Type your secret emoji'],
['Chhupayi Chats Kholo','Open hidden chats'],
['Private chat ke naye message','New private chat messages'],
['Group ke naye message','New group messages'],
['City, Pakistan aur World rooms','City, Pakistan and World rooms'],
['Koi dost banne ki request bheje to khabar mile','Get notified when someone sends you a friend request'],
['App band ho to bhi notification','Notifications even when the app is closed'],
['Message aaye to phone par awaaz ke saath notification aaye, app band ho tab bhi. Pehli dafa ijazat mangega','Get a notification with sound when a message arrives, even if the app is closed. It asks permission the first time'],
['Notification ki haalat','Notification status'],['Check ho raha hai…','Checking…'],
['Notification Test Karo','Test notification'],
['Notification mein message bhi dikhe','Show the message in the notification'],
['Message aate hi screen ke upar dikhe, band screen par bhi — phone mein ye setting on karo','Show at the top of the screen when a message arrives, even on the lock screen — turn this setting on in your phone'],
['Notification ki awaaz baje','Play a notification sound'],
['Saari awaazein sun kar pasand ki chuno','Listen to all sounds and pick your favourite'],
['Message aane par phone vibrate kare','Vibrate when a message arrives'],
['Phone kaisa vibrate kare','How the phone vibrates'],
['Mute karo to is room ki notification nahi aayegi','Mute to stop notifications from this room'],
['App ka rang','App colour'],['Chota','Small'],['Bada','Large'],
['Sirf home screen ke peeche apni photo ya mazay wala design','Your photo or a fun design behind the home screen only'],
['Sirf chatting screen ke peeche, home se bilkul alag','Behind the chat screen only, separate from home'],
['Message ke harf kitne bare hon','How big message text is'],
['Enter se message bhejo','Send with Enter'],
['Keyboard ka enter dabane par send ho','Send when you press Enter on the keyboard'],
['Aksar sawal (FAQ)','Frequently asked questions (FAQ)'],
['Dost kaise banayen?','How do I make friends?'],
['Upar add wale button se username (ID) likh kar dost dhoondho aur friend request bhejo. Woh Accept kare to hi private chat khulegi.','Use the add button above, type a username (ID) to find a friend and send a friend request. Private chat opens only when they accept.'],
['Google se login kaise hoga?','How do I log in with Google?'],
['Logout karke login screen par "Google Se Login Karo" dabao. Ek dafa login ho jaye to app seedha khulti hai.','Log out and tap "Continue with Google" on the login screen. Once logged in, the app opens directly.'],
['Tum khud chunte ho: Status page ke upar "kis kis ko dikhana hai" wale option se sab ko, sirf doston ko, kuch logon ko chhupa kar, ya sirf chune hue logon ko. Status sirf video hota hai aur 24 ghante baad khud hat jata hai.','You choose: on the Status page, use the audience option to show everyone, only friends, hide from some people, or only selected people. Status is video only and removes itself after 24 hours.'],
['Koi tang kare to kya karoon?','What if someone bothers me?'],
['Us ki profile khol kar Block aur Report karo. Block ke baad woh tumhein message nahi kar sakega.','Open their profile and Block and Report them. After blocking, they cannot message you.'],
['App band ho to notification aayegi?','Will I get notifications when the app is closed?'],
['Haan, Settings → Notifications mein "App band ho to bhi notification" on karo aur ijazat do. App home screen par install ho to sab se acha chalta hai. Notification par Reply likh kar wahin se jawab bhi ja sakta hai. App khuli ho to GupShup ki apni awaaz bajti hai; app poori band ho to awaaz phone khud deta hai, woh phone ki setting se badalti hai.','Yes, turn on "Notifications even when the app is closed" in Settings → Notifications and allow permission. It works best when the app is installed on your home screen. You can also reply right from the notification. When the app is open, GupShup plays its own sound; when fully closed, the phone plays its own sound, which changes in phone settings.'],
['Call kaise hogi?','How do calls work?'],
['Dost ki private chat kholo, upar voice call aur video call ke button hain. Call ke liye dost ki app khuli ya background mein honi chahiye, app poori band ho to call nahi aayegi. Mobile data par call na lage to WiFi par try karo.','Open a friend’s private chat — voice call and video call buttons are at the top. For a call, your friend’s app must be open or in the background; if fully closed, the call will not come through. If it does not connect on mobile data, try WiFi.'],
['Message screen ke upar pop hoga ya sirf upar wali patti (shade) mein rahega — ye phone ki notification setting tay karti hai, app code se nahi badal sakti. Ek dafa ye kar do, phir har message upar pop hoga:','Whether a message pops at the top of the screen or stays in the shade is decided by your phone notification setting — the app cannot change it. Do this once, then every message will pop at the top:'],
['Sab se asaan tareeqa:','Easiest way:'],
['Upar se screen neeche kheench kar GupShup ki koi notification dhoondho','Pull down from the top of the screen and find a GupShup notification'],
['Us notification par lamba press karo, phir Settings / gear wala nishan dabao','Long-press that notification, then tap the Settings / gear icon'],
['Wahan jo category dikhe us par tap karo aur Urgent chuno — kuch phones mein is ka naam Pop on screen, Floating notifications ya Heads-up hota hai, woh ON karo','Tap the category shown there and choose Urgent — on some phones it is called Pop on screen, Floating notifications or Heads-up, turn that ON'],
['Usi jagah Sound ON karke awaaz chuno aur Vibrate ON karo — bina awaaz/vibration ke phone pop nahi karta','In the same place, turn Sound ON, pick a sound, and turn Vibrate ON — without sound/vibration the phone does not pop'],
['Lock screen → Show content chuno taake band screen par naam aur message dikhe','Choose Lock screen → Show content so name and message show on the lock screen'],
['Notification na mile to:','If you cannot find a notification:'],
['Phone Settings → Apps → GupShup (na mile to Chrome) → Notifications ON karo, phir andar wali category par tap karke upar wala Urgent / Pop on screen ON karo.','Phone Settings → Apps → GupShup (or Chrome if not found) → turn Notifications ON, then tap the category inside and turn Urgent / Pop on screen ON.'],
['Saath ye bhi: Battery → Unrestricted karo aur Do Not Disturb band rakho, warna pop aur awaaz ruk jate hain.','Also: set Battery → Unrestricted and keep Do Not Disturb off, otherwise pop and sound stop.'],
['App ki taraf se sab tayyar hai: har message ki notification foran awaaz aur vibration ke saath aati hai. Bas phone ki ye ek setting on honi chahiye.','Everything is ready from the app side: every message notification comes instantly with sound and vibration. Only this one phone setting needs to be on.'],
['Abhi Test Karo','Test now'],
['Mic dabate hi recording direct start hogi, bas ek dafa ye pakka kar do:','Recording will start directly when you tap the mic, just confirm this once:'],
['Allow wala box aaye to sirf Allow dabao — Allow this time wala nahi, woh ek dafa ki ijazat hoti hai aur phir dobara maangta hai','When the Allow box appears, tap only Allow — not Allow this time, that is one-time permission and it will ask again'],
['App ko home screen par install karke wahan se kholo, browser tab se nahi — install wali app mein ijazat pakki yaad rehti hai','Install the app on your home screen and open it from there, not a browser tab — the installed app remembers permission firmly'],
['Ye ek dafa ho jaye to phone ijazat yaad rakh leta hai aur phir mic dabate hi voice direct start hoti hai, Allow wala box nahi aata.','Once this is done, the phone remembers permission and voice starts directly when you tap the mic, with no Allow box.'],
['Is phone par GupShup ki jagah','GupShup space on this phone'],
['App ka data:','App data:'],['Save settings:','Saved settings:'],
['Tumhari bheji photos:','Photos you sent:'],['Tumhare status (24 ghante):','Your statuses (24 hours):'],
['jagah mili hai','space available'],['maloom nahi','unknown'],
['Chats ikathi ho rahi hain…','Collecting chats…'],
['Backup nahi bana, dobara try karo','Backup failed, try again'],
['Password kam se kam 6 harf ka rakho','Keep the password at least 6 characters'],
['Dono password ek jaise nahi hain','Both passwords do not match'],
['Badal raha hai…','Changing…'],['Password nahi badla:','Password not changed:'],
['Password badal gaya','Password changed'],
['Account delete karo?','Delete account?'],
['Ye wapas nahi aayega. Profile, photo, status aur dost khatam ho jayenge.','This cannot be undone. Your profile, photo, status and friends will be deleted.'],
['Pakka karne ke liye neeche DELETE likho.','Type DELETE below to confirm.'],
['Haan, Account Delete Karo','Yes, delete account'],['Pehle DELETE likho','Type DELETE first'],
['Delete ho raha hai…','Deleting…'],
['Neela Aasmaan','Blue Sky'],['Raat','Night'],['Saada','Plain'],
['alag set hoga, dusri screen wala nahi badlega. Photo poori screen par fixed lagegi, scroll par nahi hilegi.','is set separately, the other screen will not change. The photo stays fixed on the full screen and will not move when scrolling.'],
['Meri photo lagi hui hai','My photo is set'],['Apni photo lagao','Add your photo'],
['Photo badalne ke liye dabao, phir crop karke Done aur Save karo','Tap to change the photo, then crop and tap Done and Save'],
['Gallery se koi bhi photo chuno, crop karo, Done phir Save dabao','Choose any photo from the gallery, crop it, then tap Done and Save'],
['Kitna gehra (dim) ho — kam rakho ge to design roshan aur mazay wala lagega','How dark (dim) — keep it low so the design stays bright and fun'],
['Crop badlo','Change crop'],['Is screen ki photo hatao','Remove photo from this screen'],
['Photo hata di, Rainbow design lag gaya','Photo removed, Rainbow design applied'],
['lag gaya','applied'],['par photo poori screen par lag gayi','photo applied to the full screen'],
['Photo save nahi hui, chhoti photo try karo','Photo not saved, try a smaller photo'],
['Crop nahi khula, photo dobara chuno','Crop did not open, choose the photo again'],
['Ye photo nahi hai. Gallery se koi photo chuno','This is not a photo. Choose a photo from the gallery'],
['Ye photo nahi laga sakte','This photo cannot be used'],
['Photo Crop Karo','Crop photo'],['Aaj','Today'],
['Assalam o Alaikum!','Hello!'],['Walaikum Assalam, kaisay ho?','Hi, how are you?'],
['Wallpaper bohat acha lag raha hai','The wallpaper looks great'],
['Aayi hui requests','Received requests'],['Bheji hui requests','Sent requests'],
['Reject kar di','Rejected'],
['log · sab baat kar sakte hain','members · everyone can chat'],
['Photo dekho','View photo'],['Auto-download band hai, tap karke kholo','Auto-download is off, tap to open'],
['Voice nahi gayi — bubble par tap karke dobara bhejo','Voice not sent — tap the bubble to send again'],
['Unmute ho gaya','Unmuted'],['Mute ho gaya','Muted'],['Report Karo','Report'],
['ke saare message sab ke liye delete ho jayenge. Ye wapas nahi aayenge.','all messages will be deleted for everyone. They will not come back.'],
['Room Badlo','Edit room'],['Room ka naam','Room name'],
['Tafseel (naam ke neeche wali line)','Description (line under the name)'],
['Room ki photo','Room photo'],['Gallery se photo chuno','Choose photo from gallery'],
['Photo lag rahi hai…','Adding photo…'],['Naam likho','Type a name'],
['Room badal gaya','Room updated'],['Group Badlo','Edit group'],
['Tafseel','Description'],['Group ki photo','Group photo'],
['Keys Dobara Lagao','Apply keys again'],
['room mein add ho gaya','was added to the room'],
['Tayyar ho raha hai…','Getting ready…'],['Cover lag raha hai','Adding cover'],
['Band karo','Close'],['Photo ghumao','Rotate photo'],['Dost add karo','Add friend'],
['Group photo lagao','Add group photo'],['Saaf karo','Clear'],
['Video upload karo','Upload video'],['Reply likho…','Reply…'],['Comment likho…','Write a comment…'],
['Video, banda ya #hashtag dhundo','Search video, person or #hashtag'],
['Description (chaaho to)','Description (optional)'],
['Upar right side par','At the top right, tap the'],['(teen nuqte)','(three dots)'],
['wala menu dabao','menu'],['wala button dabao (chaukor dabba, upar teer)','button (square box, arrow up)'],
['Neeche','At the bottom, tap the'],['chuno','choose'],
['dabao — GupShup ka icon home screen par aa jayega','— the GupShup icon will appear on your home screen'],
['GupShup App Download Karo','Download the GupShup app'],
['App phone ki home screen par lag jayegi. Phir icon dabate hi seedha khulegi.','The app will be added to your phone home screen. Then tapping the icon opens it directly.'],
['iPhone par:','On iPhone:'],['Android (Chrome) par:','On Android (Chrome):'],
['Samajh Gaya','Got it'],['Install ruk gaya. Jab chaho Download button daba lena','Install stopped. Tap the Download button whenever you like'],
['Password ya service-role key kabhi yahan mat dalna — sirf Project URL aur anon/publishable key.','Never enter a password or service-role key here — only the Project URL and anon/publishable key.'],
['GupShup mein khush amdeed','Welcome to GupShup'],
['Doston se chat karo, status lagao, apne sheher se juro','Chat with friends, post status, connect with your city'],
['Google Se Login Karo','Continue with Google'],['ya email se','or with email'],
['tumhara@email.com','you@email.com'],['Login Karo','Log in'],['Naya Account Banao','Create new account'],
['Ek dafa login karo, phir app seedha khulegi.','Log in once, then the app opens directly.'],
['Sirf naam aur username dikhega, number nahi','Only name and username are shown, never your number'],
['Email aur password likho','Type your email and password'],
['Email likho aur password kam se kam 6 harf ka rakho','Type your email and keep the password at least 6 characters'],
['Account ban gaya, ab Login Karo dabao','Account created, now tap Log in'],
['Apni profile banao','Create your profile'],['Tumhara naam','Your name'],
['Username (8+ harf, abc + 123 lazmi)','Username (8+ characters, letters + numbers required)'],
['Sheher (tum khud apne sheher ke room mein add ho jaoge)','City (you will be added to your city room)'],
['Photo (chaaho to)','Photo (optional)'],['Photo Lagao','Add photo'],
['Username kam se kam 8 harf ka ho','Username must be at least 8 characters'],
['Sirf choti abc, 123 aur _ chalega','Only lowercase letters, numbers and _ are allowed'],
['Username mein abc (harf) lazmi hai','Username must contain letters'],
['Username mein 123 (number) lazmi hai','Username must contain numbers'],
['Request Bheji','Request sent'],
['Tumhara account','Your account is with'],
['se hai, is liye password yahan se nahi badlega. Password badalna ho to apne Google account ki settings se badlo.','so the password cannot be changed here. To change it, use your Google account settings.'],
['Account delete karne se tumhari','Deleting your account removes your'],
['profile, photo, status aur dost','profile, photo, status and friends'],
['khatam ho jayenge aur tum sab ki list se ghayab ho jaoge. Jo chats dusron ke paas hain woh unke paas reh sakti hain.','and you disappear from everyone’s list. Chats other people have may stay with them.'],
['na dusre ko tumhare neelay (seen wale) tick dikhenge, na tumhein unke','neither side sees blue seen ticks'],
['Chats aur photos server (Supabase free plan) par save hote hain: 500 MB database, 1 GB files.','Chats and photos are saved on the server (free plan): 500 MB database, 1 GB files.'],
['Upar add wale button se username (ID) likh kar dost dhoondho aur friend request bhejo. Woh Accept kare to hi private chat khulegi.','Use the add button above, type a username (ID) to find a friend and send a friend request. Private chat opens only when they accept.'],
['Dost ki private chat kholo, upar  voice call aur  video call ke button hain. Call ke liye dost ki app khuli ya background mein honi chahiye, app poori band ho to call nahi aayegi. Mobile data par call na lage to WiFi par try karo.','Open a friend’s private chat — voice call and video call buttons are at the top. For a call, your friend’s app must be open or in the background; if fully closed, the call will not come through. If it does not connect on mobile data, try WiFi.'],
['Message screen ke upar pop hoga ya sirf upar wali patti (shade) mein rahega — ye phone ki notification setting tay karti hai, app code se nahi badal sakti. Ek dafa ye kar do, phir har message upar pop hoga:','Whether a message pops at the top of the screen or stays in the shade is decided by your phone notification setting — the app cannot change it. Do this once, then every message will pop at the top:'],
['Upar se screen neeche kheench kar GupShup ki koi notification dhoondho','Pull down from the top of the screen and find a GupShup notification'],
['Us notification par','On that notification,'],
['lamba press','long-press'],['karo, phir','then tap the'],
['wala nishan dabao','icon'],
['Wahan jo category dikhe us par tap karo aur','Tap the category shown there and choose'],
['chuno — kuch phones mein is ka naam','— on some phones it is called'],
['hota hai, woh','turn that'],
['Usi jagah','In the same place, turn'],
['ON karke awaaz chuno aur','ON, pick a sound, and turn'],
['ON karo — bina awaaz/vibration ke phone pop nahi karta','ON — without sound/vibration the phone does not pop'],
['chuno taake band screen par naam aur message dikhe','so name and message show on the lock screen'],
['Phone Settings → Apps → GupShup (na mile to Chrome) → Notifications ON karo, phir andar wali category par tap karke upar wala Urgent / Pop on screen ON karo.','Phone Settings → Apps → GupShup (or Chrome if not found) → turn Notifications ON, then tap the category inside and turn Urgent / Pop on screen ON.'],
['Saath ye bhi:','Also:'],
['karo aur','and keep'],
['band rakho, warna pop aur awaaz ruk jate hain.','off, otherwise pop and sound stop.'],
['Allow wala box aaye to sirf','When the Allow box appears, tap only'],
['dabao —','— not'],
['wala nahi, woh ek dafa ki ijazat hoti hai aur phir dobara maangta hai','that is one-time permission and it will ask again'],
['App ko','Install the app on your'],
['home screen par install','home screen'],
['karke wahan se kholo, browser tab se nahi — install wali app mein ijazat pakki yaad rehti hai','and open it from there, not a browser tab — the installed app remembers permission firmly'],
['Tumhare status (24 ghante):','Your statuses (24 hours):'],
['Pakka karne ke liye neeche','Type'],['likho.','below to confirm.'],
['Ungli se photo hilao · do ungliyon se bara/chota karo','Drag the photo · pinch to zoom'],
['Jitna hissa frame mein hai wohi wallpaper lagega. Phir Done dabao','The part in the frame becomes the wallpaper. Then tap Done'],
['Wapas crop karo','Back to crop'],['Save — Photo Lagao','Save — set photo'],
['Group badlo (naam/photo)','Edit group (name/photo)'],
['Room badlo (naam/photo)','Edit room (name/photo)'],
['Saari chat delete karo (sab ke liye)','Delete all chat (for everyone)'],
['Saari chat delete karo?','Delete all chat?'],
['saare message sab ke liye','all messages for everyone'],
['delete ho jayenge. Ye wapas nahi aayenge.','will be deleted. They will not come back.'],
['Haan, sab delete karo','Yes, delete all'],['Saari chat saaf ho gayi','All chat cleared'],
['Ye message delete karo','Delete this message'],
['ko control karo (kick / ban / mute)','— control (kick / ban / mute)'],
['Message delete ho gaya (sab ke liye)','Message deleted (for everyone)'],
['Contact dekho','View contact'],['Wallpaper badlo','Change wallpaper'],
['Chat saaf karo','Clear chat'],['Chat delete karo','Delete chat'],
['Block karo','Block'],['Room info · log dekho','Room info · see members'],
['Message bhejo','Send message'],
['Pin hatao','Unpin'],['Mute hatao','Unmute'],['Nayi video lagao','Post new video'],
['Band','Locked'],['Video aage peeche karo','Seek video'],['Camera ghumao','Flip camera'],
['andar wali category par tap karke upar wala','then tap the category inside and turn'],
['ON karo','turn ON'],['karo','do it'],
['na mile to','or'],['Saath ye bhi','Also'],

/* v114: Settings/menus/toasts ke bache hue Roman Urdu leaks — full phrase */
['Kisi','Someone'],['Koi','Someone'],
['Community name likho','Write a community name'],
['Community ban gayi lekin members add nahi hue','Community created, but members could not be added'],
['Kam se kam ek dost chuno','Choose at least one friend'],
['har ek ko alag chat mein jayega','each person gets it in a separate chat'],
['Message likho...','Write a message...'],['Message likho','Write a message'],
['Server doosri devices ke naam nahi dikhata, lekin ye button un sab ko asal mein logout kar deta hai. Ye device login rahegi.','The server does not show other device names, but this button really logs them all out. This device stays signed in.'],
['Nahi hua, dobara try karo','It did not work, try again'],
['Message ko daba kar rakho, phir star dabao.','Press and hold a message, then tap star.'],
['Read all nahi hua, internet check karo','Could not mark all as read. Check your internet.'],
['Event ka naam aur waqt likho','Write the event name and time'],
['Event nahi gaya','Event could not be sent'],
['Timer on karo to is chat ke naye message waqt poora honay par khud delete ho jayenge. Tumhare bheje message server se delete honge, doosray ke message tumhari screen se hat jayenge.','With the timer on, new messages in this chat delete themselves when the time is up. Messages you send are deleted from the server, and the other person\u2019s messages disappear from your screen.'],
['Chat export ho rahi hai...','Exporting chat...'],
['Export nahi hua, dobara try karo','Export failed, try again'],
['List ka naam likho','Write a list name'],
['Video par Share dabao, phir Download video chuno.','Tap Share on a video, then choose Download video.'],
['Video phone mein nahi mili, dobara download karo','Video not found on this phone. Download it again.'],
['Video nahi chali','Video could not play'],
['Download nahi hua, dobara try karo','Download failed, try again'],
['Requests band hain','Requests are off'],
['Offline videos mein save hogi','Will save to Offline videos'],
['Phone aur Offline videos mein save hogi','Saves to your phone and Offline videos'],
['Download ho gaya, phone mein save hai','Downloaded and saved to your phone'],
['Phone mein save karo','Save to phone'],
['Gallery mein save ho rahi hai','Saving to gallery'],
['Gallery mein save hogi','Will save to your gallery'],
['Gallery mein save karo','Save to gallery'],
['Share karo','Share'],['Repost karo','Repost'],['Repost khatam karo','Remove repost'],
['Tumhare followers ko ye video dikhegi','Your followers will see this video'],
['Link copy karo','Copy link'],['Poori screen','Full screen'],
['App ke sab logon ko status show hoga, dost ho ya na ho','Everyone in the app sees your status, friend or not'],
['Sirf doston ko status show hoga','Only friends see your status'],
['Sirf chune hue doston ko status show hoga','Only selected friends see your status'],
['Sirf tumhari Close Friends list walon ko status show hoga','Only people on your Close Friends list see your status'],
['Kuch logon ko chhupao','Hide from some people'],
['Sab ko show hoga, jin logon ko chuno ge woh nahi dekhenge','Everyone sees it except the people you choose'],
['Kisi ko nahi','Nobody'],['Status koi nahi dekhega','Nobody sees your status'],
['Status kis ko show ho?','Who can see your status?'],
['Jo chuno ge, status sirf unhi ko show hoga.','Your status shows only to the people you choose.'],
['Abhi:','Now:'],['aur chahiye','more needed'],['Poora ho gaya','Complete'],
['Shartein poori ho gayi hain. Payout abhi on nahi hai','Conditions complete. Payout is not on yet'],
['10,000 followers + 10 lakh likes par channel monetize hoga','Reach 10,000 followers + 1,000,000 likes to monetize your channel'],
['Shartein poori','Conditions complete'],['Kamai (Monetize)','Earnings (Monetize)'],['Kamai','Earnings'],
['Tumne dono shartein poori kar li hain. Gift aur Live wali kamai abhi on nahi hai — payout on honay par yahin khabar milegi, us se pehle paisay nahi milenge.','You have completed both conditions. Gift and Live earnings are not on yet — you will see the news here when payout turns on. No money is paid before that.'],
['Channel monetize karne ke liye dono shartein poori karo:','Complete both conditions to monetize your channel:'],
['Roz achi videos lagao, doston ko follow karne ko kaho. Shartein poori honay par payout ka system on kiya jayega — abhi Gift/Live kamai on nahi hai.','Post good videos every day and ask friends to follow you. The payout system turns on when the conditions are complete — Gift and Live earnings are not on yet.'],
['Videos Lagao','Post videos'],['Band Karo','Close'],
['Feed scroll karte hi video khud chale','Videos play automatically as you scroll the feed'],
['Video bina awaaz shuru ho','Videos start without sound'],
['Tez (Default)','Loud (Default)'],
['Sab se tez aur zor ki awaaz — door rakha phone bhi sunai de','The loudest, strongest sound — hear it even from far away'],
['Naram, meethi, saaf — GupShup ki pehchan','Soft, sweet and clear — the GupShup sound'],
['Chhota sa pop','A small pop'],['Ghanti','Bell'],['Ghanti jaisi goonj','A ringing bell sound'],
['Seeti','Whistle'],['Upar jaati seeti','A rising whistle'],
['Chamakti hui halki dhun','A bright, light tune'],['Saaf bell, do sur','A clear bell, two notes'],
['Paani ke bulbule jaisi','Like water bubbles'],['Piano ke teen sur','Three piano notes'],
['Lakdi jaisi meethi thap','A sweet wooden tap'],['Game jaisi digital beep','A game-like digital beep'],
['Bohat halki, raat ke liye','Very soft, for the night'],
['Koi awaaz nahi','No sound'],['Sirf notification, awaaz band','Notification only, no sound'],
['Do chhoti, ek lambi','Two short, one long'],
['Sab se zor ki vibration — side rakha phone bhi hil jaye','The strongest vibration — the phone shakes even beside you'],
['Do barabar jhatke','Two equal buzzes'],['Halka','Light'],['Ek halka sa jhatka','One light buzz'],
['Lamba','Long'],['Ek lambi vibration','One long vibration'],
['Dil ki dharkan','Heartbeat'],['Dharkan jaisa andaaz','A heartbeat pattern'],
['Vibration nahi','No vibration'],['Phone vibrate nahi karega','The phone will not vibrate'],
['Tumhara account','Your account'],
['se hai, is liye password yahan se nahi badlega. Password badalna ho to apne Google account ki settings se badlo.','sign-in, so the password cannot change here. To change it, use your Google account settings.'],
['Naya password dobara likho','Write the new password again'],['Naya password','New password'],
['Kam se kam 6 harf','At least 6 characters'],['Dobara wahi password','Same password again'],
['Password Badlo','Change password'],['Khatarnaak hissa','Danger zone'],
['Account delete karne se tumhari','Deleting your account removes your'],
['profile, photo, videos, status, likes, followers aur dost','profile, photo, videos, status, likes, followers and friends'],
['khatam ho jayenge aur tum sab ki list se ghayab ho jaoge. Jo chats dusron ke paas hain woh unke paas reh sakti hain.','and you disappear from everyone\u2019s list. Chats other people have may stay with them.'],
['Mera Account Delete Karo','Delete my account'],
['Kaun kya dekh sakta hai','Who can see what'],
['Online hona aur aakhri dafa kab aaye','Online status and when you were last here'],
['Tumhari photo kaun dekh sakta hai','Who can see your photo'],
['Tumhara about kaun dekh sakta hai','Who can see your about'],
['Status kis kis ko dikhe','Who sees your status'],
['Video status kaun dekh sakta hai','Who can see your video status'],
['Following list hide karo','Hide following list'],
['On karo to koi nahi dekh sakega tum kin logon ko follow karte ho. Followers ki list aur ginti sab ko dikhegi','When on, nobody can see who you follow. Your followers list and count stay visible to everyone'],
['Kaun rabta kar sakta hai','Who can contact you'],
['Request kaun bhej sakta hai','Who can send you requests'],
['Hisab ho raha hai…','Calculating…'],['Cache saaf karo','Clear cache'],
['Phone mein save app ki purani files saaf ho jayengi. Chats aur account ko kuch nahi hoga.','Old app files saved on this phone will be cleared. Your chats and account stay safe.'],
['Is Phone Ka Cache Saaf Karo','Clear cache on this phone'],
['Chats aur photos server (Supabase free plan) par save hote hain: 500 MB database, 1 GB files.','Chats and photos are saved on the server (free plan): 500 MB database, 1 GB files.'],
['Koi block nahi hai','Nobody is blocked'],
['Aksar sawal (FAQ)','Frequently asked questions'],
['Dost kaise banayen?','How do I make friends?'],
['Upar add wale button se username (ID) likh kar dost dhoondho aur friend request bhejo. Woh Accept kare to hi private chat khulegi.','Use the add button at the top, type a username (ID), find your friend and send a friend request. Private chat opens only after they accept.'],
['Google se login kaise hoga?','How does Google sign-in work?'],
['Logout karke login screen par "Google Se Login Karo" dabao. Ek dafa login ho jaye to app seedha khulti hai.','Log out and tap the Google sign-in button on the login screen. Once signed in, the app opens straight away.'],
['Status kaun dekh sakta hai?','Who can see my status?'],
['Tum khud chunte ho: Status page ke upar "kis kis ko dikhana hai" wale option se sab ko, sirf doston ko, kuch logon ko chhupa kar, ya sirf chune hue logon ko. Status sirf video hota hai aur 24 ghante baad khud hat jata hai.','You choose: use the audience option at the top of the Status page — everyone, friends only, hide from some people, or selected friends only. Status is video only and disappears after 24 hours.'],
['Koi tang kare to kya karoon?','What if someone bothers me?'],
['Us ki profile khol kar Block aur Report karo. Block ke baad woh tumhein message nahi kar sakega.','Open their profile and tap Block and Report. After blocking, they cannot message you.'],
['App band ho to notification aayegi?','Will notifications come when the app is closed?'],
['Haan, Settings → Notifications mein "App band ho to bhi notification" on karo aur ijazat do. App home screen par install ho to sab se acha chalta hai. Notification par Reply likh kar wahin se jawab bhi ja sakta hai. App khuli ho to GupShup ki apni awaaz bajti hai; app poori band ho to awaaz phone khud deta hai, woh phone ki setting se badalti hai. Message preview, sound aur vibration ki settings app khuli/background mein lagti hain; band app mein phone ki notification category sab se zyada asar karti hai.','Yes. Turn on "Notifications even when the app is closed" in Settings, Notifications, and allow permission. It works best when the app is installed on your home screen. You can also reply right from the notification. While the app is open, GupShup plays its own sound; when fully closed, the phone gives the sound from its own settings. Preview, sound and vibration settings apply while the app is open or in the background; for a closed app, the phone notification category matters most.'],
['Call kaise hogi?','How do calls work?'],
['Dost ki private chat kholo, upar voice call aur video call ke button hain. App band ho to call ki notification aa sakti hai, lekin ring nahi bajegi — notification tap karke app kholo, phir call uthao. Mobile data par call na lage to WiFi par try karo.','Open a friend\u2019s private chat — the voice and video call buttons are at the top. If the app is closed, a call notification can arrive but it will not ring — tap it, open the app, then answer. If a call does not connect on mobile data, try WiFi.'],
['Madad aur maloomat','Help and info'],['Support se rabta karo','Contact support'],
['Email bhejo, jawab milega','Send an email and you will get a reply'],
['Tumhara data kaise istemal hota hai','How your data is used'],['App ke usool','App rules'],
['Chhupayi chats','Hidden chats'],
['alag set hoga, dusri screen wala nahi badlega. Photo poori screen par fixed lagegi, scroll par nahi hilegi. Apni photo sirf is phone par rehti hai — dusre phone par design lagega.','is set separately; the other screen will not change. The photo stays fixed on the full screen and will not move when scrolling. Your photo stays only on this phone — other phones use the design.'],
['Meri photo lagi hui hai','My photo is set'],['Apni photo lagao','Set your own photo'],
['Photo badalne ke liye dabao, phir crop karke Done aur Save karo','Tap to change the photo, then crop and tap Done and Save'],
['Gallery se koi bhi photo chuno, crop karo, Done phir Save dabao','Choose any photo from the gallery, crop it, then tap Done and Save'],
['Kitna gehra (dim) ho — kam rakho ge to design roshan aur mazay wala lagega','How dark (dim) — keep it low and the design stays bright and fun'],

['Jagah, waqt, sab kuch','Place, time, everything'],['Pehli','First'],['Agli','Next'],['Call uthao','Answer call'],['Roko','Stop'],

['Log out','Log out'],['Logged out','Logged out'],['Logging out','Logging out'],['log out','log out'],['logged out','logged out'],
['10,00,000 (10 lakh) likes','1,000,000 likes'],['Abhi',''],

['Nahi, rehne do','No, keep it'],['Nahi, Rehne Do','No, keep it'],['Haan, sab delete karo','Yes, delete all'],
['Is waqt mein awaaz aur vibration band rahegi, khabar phir bhi aayegi','Sound and vibration stay off in these hours, alerts still arrive'],
['Cover tayyar hai, Save Karo dabao','Cover is ready, tap Save'],

];
/* v104: tarjuma sirf poore lafz/phrase par — 'ya' jaisa chhota lafz
   'kiya' ke andar ghus kar 'kior' nahi banayega, 'Log' Logout ko nahi torega. */
const TR_MAP=new Map();
for(const [a,b] of TR)if(!TR_MAP.has(a))TR_MAP.set(a,b);
const TR_SORTED=[...TR_MAP.entries()].sort((a,b)=>b[0].length-a[0].length);
/* v103: baaki languages — English label se tarjuma. Jo label yahan nahi,
   woh English mein rahega, Roman Urdu kisi language mein nahi aayega. */
const I18N={"hi":{"Chats":"चैट","Status":"स्टेटस","Videos":"वीडियो","Rooms":"रूम","Settings":"सेटिंग्स","Language":"भाषा","Search":"खोजें","Message":"संदेश","Send":"भेजें","Close":"बंद करें","Back":"पीछे","Cancel":"रद्द करें","Delete":"हटाएँ","Edit":"बदलें","Save":"सहेजें","Saved":"सहेजा गया","Yes":"हाँ","No":"नहीं","Profile":"प्रोफ़ाइल","Edit profile":"प्रोफ़ाइल बदलें","Share profile":"प्रोफ़ाइल साझा करें","Follow":"फ़ॉलो करें","Following":"फ़ॉलो कर रहे हैं","Followers":"फ़ॉलोअर","Likes":"पसंद","Views":"देखा गया","Like":"पसंद करें","Comment":"टिप्पणी","Comments":"टिप्पणियाँ","Share":"साझा करें","Repost":"रीपोस्ट","Online":"ऑनलाइन","online":"ऑनलाइन","last seen":"आख़िरी बार देखा","Last seen":"आख़िरी बार देखा","today":"आज","Yesterday":"कल","Today":"आज","Add friend":"दोस्त जोड़ें","Friends":"दोस्त","Friend requests":"दोस्ती के अनुरोध","Accept":"स्वीकार करें","Reject":"अस्वीकार करें","Block":"ब्लॉक करें","Unblock":"अनब्लॉक करें","Report":"रिपोर्ट करें","Mute":"म्यूट करें","Unmute":"अनम्यूट करें","Pin":"पिन करें","Unpin":"अनपिन करें","Reply":"जवाब दें","Copy":"कॉपी करें","Forward":"आगे भेजें","Group":"ग्रुप","Groups":"ग्रुप","New group":"नया ग्रुप","Create group":"ग्रुप बनाएँ","Add people":"लोग जोड़ें","Members":"सदस्य","Owner":"मालिक","Privacy":"गोपनीयता","Notifications":"सूचनाएँ","Account":"खाता","Help":"मदद","Logout":"लॉग आउट","Login":"लॉग इन","Sign up":"साइन अप","Email":"ईमेल","Password":"पासवर्ड","Name":"नाम","Username":"यूज़रनेम","City":"शहर","About":"बारे में","Photo":"फ़ोटो","Video":"वीडियो","Voice message":"वॉइस संदेश","Call":"कॉल","Video call":"वीडियो कॉल","Voice call":"वॉइस कॉल","Ringing":"घंटी बज रही है","Calling":"कॉल हो रही है","End call":"कॉल समाप्त करें","My status":"मेरा स्टेटस","Post video":"वीडियो डालें","Watch video":"वीडियो देखें","New video":"नया वीडियो","Everyone":"सभी","Friends only":"केवल दोस्त","Only me":"केवल मैं","Nobody":"कोई नहीं","Hidden chats":"छिपी चैट","Hide chat":"चैट छिपाएँ","Unhide chat":"चैट वापस लाएँ","Wallpaper":"वॉलपेपर","Theme":"थीम","Storage and data":"स्टोरेज और डेटा","Appearance":"दिखावट","Sound and vibration":"आवाज़ और कंपन","Download app":"ऐप डाउनलोड करें","Upgrade":"अपग्रेड","Add a caption":"कैप्शन लिखें","Who can see my status?":"मेरा स्टेटस कौन देख सकता है?","Last seen & online":"आख़िरी बार देखा और ऑनलाइन","Read receipts":"पढ़ने की रसीद","Seen":"देखा गया","Delivered":"पहुँच गया","Upload":"अपलोड","Download":"डाउनलोड","Retry":"फिर कोशिश करें","Add":"जोड़ें","Remove":"हटाएँ","Change":"बदलें","Done":"हो गया","Next":"आगे","Skip":"छोड़ें","Allow":"अनुमति दें","Not now":"अभी नहीं","Open":"खोलें","View profile":"प्रोफ़ाइल देखें","Send request":"अनुरोध भेजें","Request sent":"अनुरोध भेजा गया","Archive":"संग्रह","Archived":"संग्रहित","Search people":"लोग खोजें","Type a message":"संदेश लिखें","No chats yet":"अभी कोई चैट नहीं","No videos yet":"अभी कोई वीडियो नहीं","Account info":"खाते की जानकारी","Help and info":"मदद और जानकारी","Contact support":"सहायता से संपर्क करें","Vibration pattern":"कंपन का तरीका","Mute rooms":"रूम म्यूट करें","Hide following list":"फ़ॉलोइंग सूची छिपाएँ","Secret emoji":"गुप्त इमोजी","Set secret emoji":"गुप्त इमोजी सेट करें","Change secret emoji":"गुप्त इमोजी बदलें","Emoji saved":"इमोजी सहेजा गया","Chat hidden":"चैट छिप गई","Chat unhidden":"चैट वापस आ गई","No hidden chats":"कोई छिपी चैट नहीं","Delete chat?":"चैट हटाएँ?","Delete all chat (for everyone)":"सारी चैट हटाएँ (सभी के लिए)","New message":"नया संदेश","Voice message sent":"वॉइस संदेश भेजा गया","Photo sent":"फ़ोटो भेजी गई","Video sent":"वीडियो भेजा गया","Sticker sent":"स्टिकर भेजा गया","Sending voice":"वॉइस भेज रहे हैं","Sending video":"वीडियो भेज रहे हैं","Sending photo":"फ़ोटो भेज रहे हैं","Add a caption…":"कैप्शन लिखें…","Message…":"संदेश…","Search…":"खोजें…","Loading":"लोड हो रहा है","Please wait":"कृपया प्रतीक्षा करें","Something went wrong":"कुछ गलत हो गया","Try again":"फिर कोशिश करें","Joined":"शामिल हुए","Left":"छोड़ दिया","Admin":"एडमिन","Make admin":"एडमिन बनाएँ","Remove from group":"ग्रुप से हटाएँ","Leave group":"ग्रुप छोड़ें","Group info":"ग्रुप जानकारी","Room info":"रूम जानकारी","Edit group":"ग्रुप बदलें","Edit room":"रूम बदलें","Description":"विवरण","Create":"बनाएँ","Select":"चुनें","Selected":"चुना गया","All":"सभी","None":"कोई नहीं","On":"चालू","Off":"बंद","Default":"डिफ़ॉल्ट","Version":"संस्करण","Premium":"प्रीमियम","Monetize":"कमाई","Earn":"कमाएँ","Invite friends":"दोस्तों को बुलाएँ","Share app":"ऐप साझा करें","Rate app":"ऐप रेट करें","Terms":"शर्तें","Privacy policy":"गोपनीयता नीति","Blocked contacts":"ब्लॉक किए संपर्क","Security":"सुरक्षा","Two-step verification":"दो-चरण सत्यापन","Change password":"पासवर्ड बदलें","Delete account":"खाता हटाएँ","My profile":"मेरी प्रोफ़ाइल","Edit Profile":"प्रोफ़ाइल बदलें","Post videos":"वीडियो डालें","For You":"आपके लिए","Following feed":"फ़ॉलोइंग फ़ीड","Trending":"ट्रेंडिंग","Live":"लाइव","Go live":"लाइव जाएँ","Gift":"उपहार","Coins":"सिक्के","Wallet":"वॉलेट","History":"इतिहास","Favourites":"पसंदीदा","Favorites":"पसंदीदा","Recent":"हाल के","Viewed":"देखे गए","Updates":"अपडेट","Channels":"चैनल","Communities":"समुदाय","Calls":"कॉल","Missed":"छूटी हुई","Incoming":"आने वाली","Outgoing":"जाने वाली","Duration":"अवधि","Speaker":"स्पीकर","Microphone":"माइक्रोफ़ोन","Camera":"कैमरा","Gallery":"गैलरी","Document":"दस्तावेज़","Location":"स्थान","Contact":"संपर्क","Poll":"मतदान","Event":"कार्यक्रम","Sticker":"स्टिकर","Emoji":"इमोजी","Text":"लिखावट","Draw":"ड्रॉ करें","Music":"संगीत","Trim":"काटें","Caption":"कैप्शन","Audience":"दर्शक","Public":"सार्वजनिक","Private":"निजी","Friends of friends":"दोस्तों के दोस्त","view":"देखा","views":"देखा गया","Following list is private":"फ़ॉलोइंग सूची निजी है","Listen":"सुनें"},"ar":{"Chats":"المحادثات","Status":"الحالة","Videos":"الفيديوهات","Rooms":"الغرف","Settings":"الإعدادات","Language":"اللغة","Search":"بحث","Message":"رسالة","Send":"إرسال","Close":"إغلاق","Back":"رجوع","Cancel":"إلغاء","Delete":"حذف","Edit":"تعديل","Save":"حفظ","Saved":"تم الحفظ","Yes":"نعم","No":"لا","Profile":"الملف الشخصي","Edit profile":"تعديل الملف الشخصي","Share profile":"مشاركة الملف الشخصي","Follow":"متابعة","Following":"أتابع","Followers":"المتابِعون","Likes":"الإعجابات","Views":"المشاهدات","Like":"إعجاب","Comment":"تعليق","Comments":"التعليقات","Share":"مشاركة","Repost":"إعادة نشر","Online":"متصل","online":"متصل","last seen":"آخر ظهور","Last seen":"آخر ظهور","today":"اليوم","Yesterday":"أمس","Today":"اليوم","Add friend":"إضافة صديق","Friends":"الأصدقاء","Friend requests":"طلبات الصداقة","Accept":"قبول","Reject":"رفض","Block":"حظر","Unblock":"إلغاء الحظر","Report":"إبلاغ","Mute":"كتم","Unmute":"إلغاء الكتم","Pin":"تثبيت","Unpin":"إلغاء التثبيت","Reply":"رد","Copy":"نسخ","Forward":"إعادة توجيه","Group":"مجموعة","Groups":"المجموعات","New group":"مجموعة جديدة","Create group":"إنشاء مجموعة","Add people":"إضافة أشخاص","Members":"الأعضاء","Owner":"المالك","Privacy":"الخصوصية","Notifications":"الإشعارات","Account":"الحساب","Help":"المساعدة","Logout":"تسجيل الخروج","Login":"تسجيل الدخول","Sign up":"إنشاء حساب","Email":"البريد الإلكتروني","Password":"كلمة المرور","Name":"الاسم","Username":"اسم المستخدم","City":"المدينة","About":"حول","Photo":"صورة","Video":"فيديو","Voice message":"رسالة صوتية","Call":"اتصال","Video call":"مكالمة فيديو","Voice call":"مكالمة صوتية","Ringing":"يرن","Calling":"جارٍ الاتصال","End call":"إنهاء المكالمة","My status":"حالتي","Post video":"نشر فيديو","Watch video":"مشاهدة الفيديو","New video":"فيديو جديد","Everyone":"الجميع","Friends only":"الأصدقاء فقط","Only me":"أنا فقط","Nobody":"لا أحد","Hidden chats":"المحادثات المخفية","Hide chat":"إخفاء المحادثة","Unhide chat":"إظهار المحادثة","Wallpaper":"الخلفية","Theme":"المظهر","Storage and data":"التخزين والبيانات","Appearance":"المظهر","Sound and vibration":"الصوت والاهتزاز","Download app":"تنزيل التطبيق","Upgrade":"الترقية","Add a caption":"أضف تعليقًا","Who can see my status?":"من يمكنه رؤية حالتي؟","Last seen & online":"آخر ظهور والاتصال","Read receipts":"إيصالات القراءة","Seen":"تمت المشاهدة","Delivered":"تم التسليم","Upload":"رفع","Download":"تنزيل","Retry":"إعادة المحاولة","Add":"إضافة","Remove":"إزالة","Change":"تغيير","Done":"تم","Next":"التالي","Skip":"تخطي","Allow":"السماح","Not now":"ليس الآن","Open":"فتح","View profile":"عرض الملف الشخصي","Send request":"إرسال طلب","Request sent":"تم إرسال الطلب","Archive":"أرشفة","Archived":"المؤرشفة","Search people":"بحث عن أشخاص","Type a message":"اكتب رسالة","No chats yet":"لا محادثات بعد","No videos yet":"لا فيديوهات بعد","Account info":"معلومات الحساب","Help and info":"المساعدة والمعلومات","Contact support":"اتصل بالدعم","Vibration pattern":"نمط الاهتزاز","Mute rooms":"كتم الغرف","Hide following list":"إخفاء قائمة المتابَعة","Secret emoji":"الإيموجي السري","Set secret emoji":"تعيين الإيموجي السري","Change secret emoji":"تغيير الإيموجي السري","Emoji saved":"تم حفظ الإيموجي","Chat hidden":"تم إخفاء المحادثة","Chat unhidden":"تم إظهار المحادثة","No hidden chats":"لا محادثات مخفية","Delete chat?":"حذف المحادثة؟","Delete all chat (for everyone)":"حذف كل المحادثة (للجميع)","New message":"رسالة جديدة","Voice message sent":"تم إرسال الرسالة الصوتية","Photo sent":"تم إرسال الصورة","Video sent":"تم إرسال الفيديو","Sticker sent":"تم إرسال الملصق","Sending voice":"جارٍ إرسال الصوت","Sending video":"جارٍ إرسال الفيديو","Sending photo":"جارٍ إرسال الصورة","Add a caption…":"أضف تعليقًا…","Message…":"رسالة…","Search…":"بحث…","Loading":"جارٍ التحميل","Please wait":"يرجى الانتظار","Something went wrong":"حدث خطأ ما","Try again":"حاول مرة أخرى","Joined":"انضم","Left":"غادر","Admin":"المشرف","Make admin":"تعيين مشرف","Remove from group":"إزالة من المجموعة","Leave group":"مغادرة المجموعة","Group info":"معلومات المجموعة","Room info":"معلومات الغرفة","Edit group":"تعديل المجموعة","Edit room":"تعديل الغرفة","Description":"الوصف","Create":"إنشاء","Select":"اختيار","Selected":"تم الاختيار","All":"الكل","None":"لا شيء","On":"تشغيل","Off":"إيقاف","Default":"افتراضي","Version":"الإصدار","Premium":"بريميوم","Monetize":"الربح","Earn":"اكسب","Invite friends":"دعوة الأصدقاء","Share app":"مشاركة التطبيق","Rate app":"تقييم التطبيق","Terms":"الشروط","Privacy policy":"سياسة الخصوصية","Blocked contacts":"جهات الاتصال المحظورة","Security":"الأمان","Two-step verification":"التحقق بخطوتين","Change password":"تغيير كلمة المرور","Delete account":"حذف الحساب","My profile":"ملفي الشخصي","Edit Profile":"تعديل الملف الشخصي","Post videos":"نشر فيديوهات","For You":"لك","Following feed":"موجز المتابَعة","Trending":"الرائج","Live":"مباشر","Go live":"بدء البث","Gift":"هدية","Coins":"عملات","Wallet":"المحفظة","History":"السجل","Favourites":"المفضلة","Favorites":"المفضلة","Recent":"الأخيرة","Viewed":"تمت مشاهدتها","Updates":"التحديثات","Channels":"القنوات","Communities":"المجتمعات","Calls":"المكالمات","Missed":"فائتة","Incoming":"واردة","Outgoing":"صادرة","Duration":"المدة","Speaker":"مكبر الصوت","Microphone":"الميكروفون","Camera":"الكاميرا","Gallery":"المعرض","Document":"مستند","Location":"الموقع","Contact":"جهة اتصال","Poll":"استطلاع","Event":"حدث","Sticker":"ملصق","Emoji":"إيموجي","Text":"نص","Draw":"رسم","Music":"موسيقى","Trim":"قص","Caption":"تعليق","Audience":"الجمهور","Public":"عام","Private":"خاص","Friends of friends":"أصدقاء الأصدقاء","view":"مشاهدة","views":"مشاهدات","Following list is private":"قائمة المتابَعة خاصة","Listen":"استمع"},"ps":{"Chats":"خبرې","Status":"حالت","Videos":"ویډیوګانې","Rooms":"خونې","Settings":"ترتیبات","Language":"ژبه","Search":"لټون","Message":"پیغام","Send":"لېږل","Close":"بندول","Back":"شاته","Cancel":"لغوه کول","Delete":"ړنګول","Edit":"سمول","Save":"خوندي کول","Saved":"خوندي شو","Yes":"هو","No":"نه","Profile":"پروفایل","Edit profile":"پروفایل سمول","Share profile":"پروفایل شریکول","Follow":"تعقیبول","Following":"تعقیبوم","Followers":"تعقیبوونکي","Likes":"خوښونې","Views":"لیدنې","Like":"خوښول","Comment":"تبصره","Comments":"تبصرې","Share":"شریکول","Repost":"بیا خپرول","Online":"آنلاین","online":"آنلاین","last seen":"وروستی لیدل","Last seen":"وروستی لیدل","today":"نن","Yesterday":"پرون","Today":"نن","Add friend":"ملګری زیاتول","Friends":"ملګري","Friend requests":"د ملګرتیا غوښتنې","Accept":"منل","Reject":"ردول","Block":"بندول","Unblock":"خلاصول","Report":"راپور","Mute":"غلي کول","Unmute":"غږ خلاصول","Pin":"ټاکل","Unpin":"ټاکل لرې کول","Reply":"ځواب","Copy":"کاپي","Forward":"مخکې لېږل","Group":"ډله","Groups":"ډلې","New group":"نوې ډله","Create group":"ډله جوړول","Add people":"خلک زیاتول","Members":"غړي","Owner":"مالک","Privacy":"محرمیت","Notifications":"خبرتیاوې","Account":"حساب","Help":"مرسته","Logout":"وتل","Login":"ننوتل","Sign up":"حساب جوړول","Email":"برېښنالیک","Password":"پټنوم","Name":"نوم","Username":"کارن نوم","City":"ښار","About":"په اړه","Photo":"انځور","Video":"ویډیو","Voice message":"غږیز پیغام","Call":"زنګ","Video call":"ویډیو زنګ","Voice call":"غږیز زنګ","Ringing":"زنګ وهي","Calling":"زنګ وهل کېږي","End call":"زنګ ختمول","My status":"زما حالت","Post video":"ویډیو خپرول","Watch video":"ویډیو لیدل","New video":"نوې ویډیو","Everyone":"ټول","Friends only":"یوازې ملګري","Only me":"یوازې زه","Nobody":"هېڅوک نه","Hidden chats":"پټې خبرې","Hide chat":"خبرې پټول","Unhide chat":"خبرې ښکاره کول","Wallpaper":"وال پیپر","Theme":"بڼه","Storage and data":"زېرمه او معلومات","Appearance":"بڼه","Sound and vibration":"غږ او لړزه","Download app":"اپ ډاونلوډ","Upgrade":"لوړول","Add a caption":"سرلیک زیاتول","Who can see my status?":"څوک زما حالت لیدلی شي؟","Last seen & online":"وروستی لیدل او آنلاین","Read receipts":"د لوستلو رسیدونه","Seen":"ولیدل شو","Delivered":"ورسېد","Upload":"پورته کول","Download":"ډاونلوډ","Retry":"بیا هڅه","Add":"زیاتول","Remove":"لرې کول","Change":"بدلول","Done":"وشو","Next":"بل","Skip":"پرېښودل","Allow":"اجازه","Not now":"اوس نه","Open":"خلاصول","View profile":"پروفایل لیدل","Send request":"غوښتنه لېږل","Request sent":"غوښتنه ولېږل شوه","Archive":"ارشیف","Archived":"ارشیف شوي","Search people":"خلک لټول","Type a message":"پیغام ولیکئ","No chats yet":"تر اوسه خبرې نشته","No videos yet":"تر اوسه ویډیو نشته","Account info":"د حساب معلومات","Help and info":"مرسته او معلومات","Contact support":"ملاتړ سره اړیکه","Vibration pattern":"د لړزې بڼه","Mute rooms":"خونې غلي کول","Hide following list":"د تعقیب لړلیک پټول","Secret emoji":"پټ ایموجي","Set secret emoji":"پټ ایموجي ټاکل","Change secret emoji":"پټ ایموجي بدلول","Emoji saved":"ایموجي خوندي شو","Chat hidden":"خبرې پټې شوې","Chat unhidden":"خبرې ښکاره شوې","No hidden chats":"پټې خبرې نشته","Delete chat?":"خبرې ړنګول؟","Delete all chat (for everyone)":"ټولې خبرې ړنګول (د ټولو لپاره)","New message":"نوی پیغام","Voice message sent":"غږیز پیغام ولېږل شو","Photo sent":"انځور ولېږل شو","Video sent":"ویډیو ولېږل شوه","Sticker sent":"سټیکر ولېږل شو","Sending voice":"غږ لېږل کېږي","Sending video":"ویډیو لېږل کېږي","Sending photo":"انځور لېږل کېږي","Add a caption…":"سرلیک زیاتول…","Message…":"پیغام…","Search…":"لټون…","Loading":"بارېږي","Please wait":"مهرباني وکړئ انتظار وکړئ","Something went wrong":"څه غلط شول","Try again":"بیا هڅه وکړئ","Joined":"یوځای شو","Left":"لاړ","Admin":"اډمین","Make admin":"اډمین کول","Remove from group":"له ډلې لرې کول","Leave group":"ډله پرېښودل","Group info":"د ډلې معلومات","Room info":"د خونې معلومات","Edit group":"ډله سمول","Edit room":"خونه سمول","Description":"تشریح","Create":"جوړول","Select":"ټاکل","Selected":"ټاکل شوی","All":"ټول","None":"هېڅ نه","On":"چالان","Off":"بند","Default":"اصلي","Version":"نسخه","Premium":"پریمیم","Monetize":"ګټه","Earn":"وګټئ","Invite friends":"ملګري بلل","Share app":"اپ شریکول","Rate app":"اپ درجه ورکول","Terms":"شرایط","Privacy policy":"د محرمیت تګلاره","Blocked contacts":"بند شوي اړیکې","Security":"امنیت","Two-step verification":"دوه پړاوه تایید","Change password":"پټنوم بدلول","Delete account":"حساب ړنګول","My profile":"زما پروفایل","Edit Profile":"پروفایل سمول","Post videos":"ویډیوګانې خپرول","For You":"ستاسو لپاره","Following feed":"د تعقیب پاڼه","Trending":"مشهور","Live":"ژوندی","Go live":"ژوندی پیلول","Gift":"ډالۍ","Coins":"سکې","Wallet":"بټوه","History":"تاریخ","Favourites":"خوښې","Favorites":"خوښې","Recent":"وروستي","Viewed":"لیدل شوي","Updates":"تازه معلومات","Channels":"چینلونه","Communities":"ټولنې","Calls":"زنګونه","Missed":"له لاسه وتلي","Incoming":"راتلونکي","Outgoing":"تلونکي","Duration":"موده","Speaker":"سپیکر","Microphone":"مایکروفون","Camera":"کیمره","Gallery":"ګالري","Document":"سند","Location":"ځای","Contact":"اړیکه","Poll":"رایې","Event":"پېښه","Sticker":"سټیکر","Emoji":"ایموجي","Text":"متن","Draw":"رسمول","Music":"موسیقي","Trim":"پرې کول","Caption":"سرلیک","Audience":"لیدونکي","Public":"عامه","Private":"شخصي","Friends of friends":"د ملګرو ملګري","view":"لیدنه","views":"لیدنې","Following list is private":"د تعقیب لړلیک شخصي دی","Listen":"واورئ"},"bn":{"Chats":"চ্যাট","Status":"স্ট্যাটাস","Videos":"ভিডিও","Rooms":"রুম","Settings":"সেটিংস","Language":"ভাষা","Search":"খুঁজুন","Message":"বার্তা","Send":"পাঠান","Close":"বন্ধ করুন","Back":"পিছনে","Cancel":"বাতিল","Delete":"মুছুন","Edit":"সম্পাদনা","Save":"সংরক্ষণ","Saved":"সংরক্ষিত","Yes":"হ্যাঁ","No":"না","Profile":"প্রোফাইল","Edit profile":"প্রোফাইল সম্পাদনা","Share profile":"প্রোফাইল শেয়ার","Follow":"ফলো করুন","Following":"ফলো করছেন","Followers":"ফলোয়ার","Likes":"পছন্দ","Views":"দেখা হয়েছে","Like":"পছন্দ করুন","Comment":"মন্তব্য","Comments":"মন্তব্য","Share":"শেয়ার","Repost":"রিপোস্ট","Online":"অনলাইন","online":"অনলাইন","last seen":"শেষ দেখা","Last seen":"শেষ দেখা","today":"আজ","Yesterday":"গতকাল","Today":"আজ","Add friend":"বন্ধু যোগ করুন","Friends":"বন্ধু","Friend requests":"বন্ধুত্বের অনুরোধ","Accept":"গ্রহণ করুন","Reject":"প্রত্যাখ্যান","Block":"ব্লক করুন","Unblock":"আনব্লক","Report":"রিপোর্ট","Mute":"নীরব করুন","Unmute":"শব্দ চালু","Pin":"পিন করুন","Unpin":"আনপিন","Reply":"উত্তর দিন","Copy":"কপি","Forward":"ফরোয়ার্ড","Group":"গ্রুপ","Groups":"গ্রুপ","New group":"নতুন গ্রুপ","Create group":"গ্রুপ তৈরি","Add people":"মানুষ যোগ করুন","Members":"সদস্য","Owner":"মালিক","Privacy":"গোপনীয়তা","Notifications":"বিজ্ঞপ্তি","Account":"অ্যাকাউন্ট","Help":"সাহায্য","Logout":"লগ আউট","Login":"লগ ইন","Sign up":"সাইন আপ","Email":"ইমেল","Password":"পাসওয়ার্ড","Name":"নাম","Username":"ব্যবহারকারীর নাম","City":"শহর","About":"সম্পর্কে","Photo":"ছবি","Video":"ভিডিও","Voice message":"ভয়েস বার্তা","Call":"কল","Video call":"ভিডিও কল","Voice call":"ভয়েস কল","Ringing":"বাজছে","Calling":"কল হচ্ছে","End call":"কল শেষ করুন","My status":"আমার স্ট্যাটাস","Post video":"ভিডিও পোস্ট করুন","Watch video":"ভিডিও দেখুন","New video":"নতুন ভিডিও","Everyone":"সবাই","Friends only":"শুধু বন্ধু","Only me":"শুধু আমি","Nobody":"কেউ না","Hidden chats":"লুকানো চ্যাট","Hide chat":"চ্যাট লুকান","Unhide chat":"চ্যাট দেখান","Wallpaper":"ওয়ালপেপার","Theme":"থিম","Storage and data":"স্টোরেজ ও ডেটা","Appearance":"চেহারা","Sound and vibration":"শব্দ ও কম্পন","Download app":"অ্যাপ ডাউনলোড","Upgrade":"আপগ্রেড","Add a caption":"ক্যাপশন যোগ করুন","Who can see my status?":"কে আমার স্ট্যাটাস দেখতে পারে?","Last seen & online":"শেষ দেখা ও অনলাইন","Read receipts":"পড়ার রসিদ","Seen":"দেখা হয়েছে","Delivered":"পৌঁছেছে","Upload":"আপলোড","Download":"ডাউনলোড","Retry":"আবার চেষ্টা","Add":"যোগ করুন","Remove":"সরান","Change":"পরিবর্তন","Done":"সম্পন্ন","Next":"পরবর্তী","Skip":"এড়িয়ে যান","Allow":"অনুমতি দিন","Not now":"এখন নয়","Open":"খুলুন","View profile":"প্রোফাইল দেখুন","Send request":"অনুরোধ পাঠান","Request sent":"অনুরোধ পাঠানো হয়েছে","Archive":"আর্কাইভ","Archived":"আর্কাইভ করা","Search people":"মানুষ খুঁজুন","Type a message":"বার্তা লিখুন","No chats yet":"এখনো কোনো চ্যাট নেই","No videos yet":"এখনো কোনো ভিডিও নেই","Account info":"অ্যাকাউন্টের তথ্য","Help and info":"সাহায্য ও তথ্য","Contact support":"সহায়তায় যোগাযোগ","Vibration pattern":"কম্পনের ধরন","Mute rooms":"রুম নীরব করুন","Hide following list":"ফলোয়িং তালিকা লুকান","Secret emoji":"গোপন ইমোজি","Set secret emoji":"গোপন ইমোজি সেট করুন","Change secret emoji":"গোপন ইমোজি বদলান","Emoji saved":"ইমোজি সংরক্ষিত","Chat hidden":"চ্যাট লুকানো হয়েছে","Chat unhidden":"চ্যাট দেখানো হয়েছে","No hidden chats":"লুকানো চ্যাট নেই","Delete chat?":"চ্যাট মুছবেন?","Delete all chat (for everyone)":"সব চ্যাট মুছুন (সবার জন্য)","New message":"নতুন বার্তা","Voice message sent":"ভয়েস বার্তা পাঠানো হয়েছে","Photo sent":"ছবি পাঠানো হয়েছে","Video sent":"ভিডিও পাঠানো হয়েছে","Sticker sent":"স্টিকার পাঠানো হয়েছে","Sending voice":"ভয়েস পাঠানো হচ্ছে","Sending video":"ভিডিও পাঠানো হচ্ছে","Sending photo":"ছবি পাঠানো হচ্ছে","Add a caption…":"ক্যাপশন যোগ করুন…","Message…":"বার্তা…","Search…":"খুঁজুন…","Loading":"লোড হচ্ছে","Please wait":"অনুগ্রহ করে অপেক্ষা করুন","Something went wrong":"কিছু ভুল হয়েছে","Try again":"আবার চেষ্টা করুন","Joined":"যোগ দিয়েছেন","Left":"ছেড়েছেন","Admin":"অ্যাডমিন","Make admin":"অ্যাডমিন করুন","Remove from group":"গ্রুপ থেকে সরান","Leave group":"গ্রুপ ছাড়ুন","Group info":"গ্রুপের তথ্য","Room info":"রুমের তথ্য","Edit group":"গ্রুপ সম্পাদনা","Edit room":"রুম সম্পাদনা","Description":"বিবরণ","Create":"তৈরি করুন","Select":"নির্বাচন করুন","Selected":"নির্বাচিত","All":"সব","None":"কিছুই না","On":"চালু","Off":"বন্ধ","Default":"ডিফল্ট","Version":"সংস্করণ","Premium":"প্রিমিয়াম","Monetize":"আয়","Earn":"আয় করুন","Invite friends":"বন্ধুদের আমন্ত্রণ","Share app":"অ্যাপ শেয়ার","Rate app":"অ্যাপ রেট করুন","Terms":"শর্তাবলী","Privacy policy":"গোপনীয়তা নীতি","Blocked contacts":"ব্লক করা যোগাযোগ","Security":"নিরাপত্তা","Two-step verification":"দুই ধাপ যাচাই","Change password":"পাসওয়ার্ড বদলান","Delete account":"অ্যাকাউন্ট মুছুন","My profile":"আমার প্রোফাইল","Edit Profile":"প্রোফাইল সম্পাদনা","Post videos":"ভিডিও পোস্ট করুন","For You":"আপনার জন্য","Following feed":"ফলোয়িং ফিড","Trending":"ট্রেন্ডিং","Live":"লাইভ","Go live":"লাইভ যান","Gift":"উপহার","Coins":"কয়েন","Wallet":"ওয়ালেট","History":"ইতিহাস","Favourites":"প্রিয়","Favorites":"প্রিয়","Recent":"সাম্প্রতিক","Viewed":"দেখা হয়েছে","Updates":"আপডেট","Channels":"চ্যানেল","Communities":"সম্প্রদায়","Calls":"কল","Missed":"মিসড","Incoming":"আগত","Outgoing":"বহির্গামী","Duration":"সময়কাল","Speaker":"স্পিকার","Microphone":"মাইক্রোফোন","Camera":"ক্যামেরা","Gallery":"গ্যালারি","Document":"নথি","Location":"অবস্থান","Contact":"যোগাযোগ","Poll":"জরিপ","Event":"ইভেন্ট","Sticker":"স্টিকার","Emoji":"ইমোজি","Text":"লেখা","Draw":"আঁকুন","Music":"সঙ্গীত","Trim":"কাটুন","Caption":"ক্যাপশন","Audience":"দর্শক","Public":"সর্বজনীন","Private":"ব্যক্তিগত","Friends of friends":"বন্ধুর বন্ধু","view":"দেখা","views":"দেখা হয়েছে","Following list is private":"ফলোয়িং তালিকা ব্যক্তিগত","Listen":"শুনুন"},"es":{"Status":"Estado","Rooms":"Salas","Settings":"Ajustes","Language":"Idioma","Search":"Buscar","Message":"Mensaje","Send":"Enviar","Close":"Cerrar","Back":"Atrás","Cancel":"Cancelar","Delete":"Eliminar","Edit":"Editar","Save":"Guardar","Saved":"Guardado","Yes":"Sí","Profile":"Perfil","Edit profile":"Editar perfil","Share profile":"Compartir perfil","Follow":"Seguir","Following":"Siguiendo","Followers":"Seguidores","Likes":"Me gusta","Views":"Vistas","Like":"Me gusta","Comment":"Comentar","Comments":"Comentarios","Share":"Compartir","Repost":"Republicar","Online":"En línea","online":"en línea","last seen":"última vez","Last seen":"Última vez","today":"hoy","Yesterday":"Ayer","Today":"Hoy","Add friend":"Añadir amigo","Friends":"Amigos","Friend requests":"Solicitudes de amistad","Accept":"Aceptar","Reject":"Rechazar","Block":"Bloquear","Unblock":"Desbloquear","Report":"Denunciar","Mute":"Silenciar","Unmute":"Activar sonido","Pin":"Fijar","Unpin":"Desfijar","Reply":"Responder","Copy":"Copiar","Forward":"Reenviar","Group":"Grupo","Groups":"Grupos","New group":"Nuevo grupo","Create group":"Crear grupo","Add people":"Añadir personas","Members":"Miembros","Owner":"Propietario","Privacy":"Privacidad","Notifications":"Notificaciones","Account":"Cuenta","Help":"Ayuda","Logout":"Cerrar sesión","Login":"Iniciar sesión","Sign up":"Registrarse","Email":"Correo","Password":"Contraseña","Name":"Nombre","Username":"Usuario","City":"Ciudad","About":"Información","Photo":"Foto","Voice message":"Mensaje de voz","Call":"Llamada","Video call":"Videollamada","Voice call":"Llamada de voz","Ringing":"Sonando","Calling":"Llamando","End call":"Terminar llamada","My status":"Mi estado","Post video":"Publicar video","Watch video":"Ver video","New video":"Nuevo video","Everyone":"Todos","Friends only":"Solo amigos","Only me":"Solo yo","Nobody":"Nadie","Hidden chats":"Chats ocultos","Hide chat":"Ocultar chat","Unhide chat":"Mostrar chat","Wallpaper":"Fondo","Theme":"Tema","Storage and data":"Almacenamiento y datos","Appearance":"Apariencia","Sound and vibration":"Sonido y vibración","Download app":"Descargar app","Upgrade":"Mejorar","Add a caption":"Añade un pie de foto","Who can see my status?":"¿Quién puede ver mi estado?","Last seen & online":"Última vez y en línea","Read receipts":"Confirmaciones de lectura","Seen":"Visto","Delivered":"Entregado","Upload":"Subir","Download":"Descargar","Retry":"Reintentar","Add":"Añadir","Remove":"Quitar","Change":"Cambiar","Done":"Listo","Next":"Siguiente","Skip":"Omitir","Allow":"Permitir","Not now":"Ahora no","Open":"Abrir","View profile":"Ver perfil","Send request":"Enviar solicitud","Request sent":"Solicitud enviada","Archive":"Archivar","Archived":"Archivados","Search people":"Buscar personas","Type a message":"Escribe un mensaje","No chats yet":"Aún no hay chats","No videos yet":"Aún no hay videos","Account info":"Información de la cuenta","Help and info":"Ayuda e información","Contact support":"Contactar soporte","Vibration pattern":"Patrón de vibración","Mute rooms":"Silenciar salas","Hide following list":"Ocultar lista de seguidos","Secret emoji":"Emoji secreto","Set secret emoji":"Establecer emoji secreto","Change secret emoji":"Cambiar emoji secreto","Emoji saved":"Emoji guardado","Chat hidden":"Chat oculto","Chat unhidden":"Chat visible","No hidden chats":"Sin chats ocultos","Delete chat?":"¿Eliminar chat?","Delete all chat (for everyone)":"Eliminar todo el chat (para todos)","New message":"Nuevo mensaje","Voice message sent":"Mensaje de voz enviado","Photo sent":"Foto enviada","Video sent":"Video enviado","Sticker sent":"Sticker enviado","Sending voice":"Enviando voz","Sending video":"Enviando video","Sending photo":"Enviando foto","Add a caption…":"Añade un pie de foto…","Message…":"Mensaje…","Search…":"Buscar…","Loading":"Cargando","Please wait":"Espera un momento","Something went wrong":"Algo salió mal","Try again":"Intentar de nuevo","Joined":"Se unió","Left":"Salió","Admin":"Administrador","Make admin":"Hacer administrador","Remove from group":"Quitar del grupo","Leave group":"Salir del grupo","Group info":"Info del grupo","Room info":"Info de la sala","Edit group":"Editar grupo","Edit room":"Editar sala","Description":"Descripción","Create":"Crear","Select":"Seleccionar","Selected":"Seleccionado","All":"Todo","None":"Ninguno","On":"Activado","Off":"Desactivado","Default":"Predeterminado","Version":"Versión","Monetize":"Monetizar","Earn":"Ganar","Invite friends":"Invitar amigos","Share app":"Compartir app","Rate app":"Valorar app","Terms":"Términos","Privacy policy":"Política de privacidad","Blocked contacts":"Contactos bloqueados","Security":"Seguridad","Two-step verification":"Verificación en dos pasos","Change password":"Cambiar contraseña","Delete account":"Eliminar cuenta","My profile":"Mi perfil","Edit Profile":"Editar perfil","Post videos":"Publicar videos","For You":"Para ti","Following feed":"Seguidos","Trending":"Tendencias","Live":"En vivo","Go live":"Transmitir en vivo","Gift":"Regalo","Coins":"Monedas","Wallet":"Billetera","History":"Historial","Favourites":"Favoritos","Favorites":"Favoritos","Recent":"Recientes","Viewed":"Vistos","Updates":"Novedades","Channels":"Canales","Communities":"Comunidades","Calls":"Llamadas","Missed":"Perdidas","Incoming":"Entrantes","Outgoing":"Salientes","Duration":"Duración","Speaker":"Altavoz","Microphone":"Micrófono","Camera":"Cámara","Gallery":"Galería","Document":"Documento","Location":"Ubicación","Contact":"Contacto","Poll":"Encuesta","Event":"Evento","Text":"Texto","Draw":"Dibujar","Music":"Música","Trim":"Recortar","Caption":"Pie de foto","Audience":"Audiencia","Public":"Público","Private":"Privado","Friends of friends":"Amigos de amigos","view":"vista","views":"vistas","Following list is private":"La lista de seguidos es privada","Listen":"Escuchar"},"fr":{"Chats":"Discussions","Status":"Statut","Videos":"Vidéos","Rooms":"Salons","Settings":"Paramètres","Language":"Langue","Search":"Rechercher","Send":"Envoyer","Close":"Fermer","Back":"Retour","Cancel":"Annuler","Delete":"Supprimer","Edit":"Modifier","Save":"Enregistrer","Saved":"Enregistré","Yes":"Oui","No":"Non","Profile":"Profil","Edit profile":"Modifier le profil","Share profile":"Partager le profil","Follow":"Suivre","Following":"Abonnements","Followers":"Abonnés","Likes":"J'aime","Views":"Vues","Like":"J'aime","Comment":"Commenter","Comments":"Commentaires","Share":"Partager","Repost":"Republier","Online":"En ligne","online":"en ligne","last seen":"vu pour la dernière fois","Last seen":"Dernière connexion","today":"aujourd'hui","Yesterday":"Hier","Today":"Aujourd'hui","Add friend":"Ajouter un ami","Friends":"Amis","Friend requests":"Demandes d'ami","Accept":"Accepter","Reject":"Refuser","Block":"Bloquer","Unblock":"Débloquer","Report":"Signaler","Mute":"Mettre en sourdine","Unmute":"Réactiver le son","Pin":"Épingler","Unpin":"Désépingler","Reply":"Répondre","Copy":"Copier","Forward":"Transférer","Group":"Groupe","Groups":"Groupes","New group":"Nouveau groupe","Create group":"Créer un groupe","Add people":"Ajouter des personnes","Members":"Membres","Owner":"Propriétaire","Privacy":"Confidentialité","Account":"Compte","Help":"Aide","Logout":"Se déconnecter","Login":"Se connecter","Sign up":"S'inscrire","Email":"E-mail","Password":"Mot de passe","Name":"Nom","Username":"Nom d'utilisateur","City":"Ville","About":"À propos","Video":"Vidéo","Voice message":"Message vocal","Call":"Appel","Video call":"Appel vidéo","Voice call":"Appel vocal","Ringing":"Sonnerie","Calling":"Appel en cours","End call":"Terminer l'appel","My status":"Mon statut","Post video":"Publier une vidéo","Watch video":"Regarder la vidéo","New video":"Nouvelle vidéo","Everyone":"Tout le monde","Friends only":"Amis uniquement","Only me":"Moi uniquement","Nobody":"Personne","Hidden chats":"Discussions masquées","Hide chat":"Masquer la discussion","Unhide chat":"Afficher la discussion","Wallpaper":"Fond d'écran","Theme":"Thème","Storage and data":"Stockage et données","Appearance":"Apparence","Sound and vibration":"Son et vibration","Download app":"Télécharger l'app","Upgrade":"Mettre à niveau","Add a caption":"Ajouter une légende","Who can see my status?":"Qui peut voir mon statut ?","Last seen & online":"Dernière connexion et en ligne","Read receipts":"Confirmations de lecture","Seen":"Vu","Delivered":"Distribué","Upload":"Téléverser","Download":"Télécharger","Retry":"Réessayer","Add":"Ajouter","Remove":"Retirer","Change":"Changer","Done":"Terminé","Next":"Suivant","Skip":"Passer","Allow":"Autoriser","Not now":"Pas maintenant","Open":"Ouvrir","View profile":"Voir le profil","Send request":"Envoyer une demande","Request sent":"Demande envoyée","Archive":"Archiver","Archived":"Archivées","Search people":"Rechercher des personnes","Type a message":"Écrire un message","No chats yet":"Aucune discussion","No videos yet":"Aucune vidéo","Account info":"Infos du compte","Help and info":"Aide et infos","Contact support":"Contacter l'assistance","Vibration pattern":"Motif de vibration","Mute rooms":"Mettre les salons en sourdine","Hide following list":"Masquer la liste des abonnements","Secret emoji":"Emoji secret","Set secret emoji":"Définir l'emoji secret","Change secret emoji":"Changer l'emoji secret","Emoji saved":"Emoji enregistré","Chat hidden":"Discussion masquée","Chat unhidden":"Discussion affichée","No hidden chats":"Aucune discussion masquée","Delete chat?":"Supprimer la discussion ?","Delete all chat (for everyone)":"Tout supprimer (pour tout le monde)","New message":"Nouveau message","Voice message sent":"Message vocal envoyé","Photo sent":"Photo envoyée","Video sent":"Vidéo envoyée","Sticker sent":"Sticker envoyé","Sending voice":"Envoi du vocal","Sending video":"Envoi de la vidéo","Sending photo":"Envoi de la photo","Add a caption…":"Ajouter une légende…","Search…":"Rechercher…","Loading":"Chargement","Please wait":"Veuillez patienter","Something went wrong":"Une erreur s'est produite","Try again":"Réessayer","Joined":"A rejoint","Left":"A quitté","Admin":"Administrateur","Make admin":"Nommer administrateur","Remove from group":"Retirer du groupe","Leave group":"Quitter le groupe","Group info":"Infos du groupe","Room info":"Infos du salon","Edit group":"Modifier le groupe","Edit room":"Modifier le salon","Create":"Créer","Select":"Sélectionner","Selected":"Sélectionné","All":"Tout","None":"Aucun","On":"Activé","Off":"Désactivé","Default":"Par défaut","Monetize":"Monétiser","Earn":"Gagner","Invite friends":"Inviter des amis","Share app":"Partager l'app","Rate app":"Noter l'app","Terms":"Conditions","Privacy policy":"Politique de confidentialité","Blocked contacts":"Contacts bloqués","Security":"Sécurité","Two-step verification":"Vérification en deux étapes","Change password":"Changer le mot de passe","Delete account":"Supprimer le compte","My profile":"Mon profil","Edit Profile":"Modifier le profil","Post videos":"Publier des vidéos","For You":"Pour vous","Following feed":"Abonnements","Trending":"Tendances","Live":"En direct","Go live":"Passer en direct","Gift":"Cadeau","Coins":"Pièces","Wallet":"Portefeuille","History":"Historique","Favourites":"Favoris","Favorites":"Favoris","Recent":"Récents","Viewed":"Vus","Updates":"Mises à jour","Channels":"Chaînes","Communities":"Communautés","Calls":"Appels","Missed":"Manqués","Incoming":"Entrants","Outgoing":"Sortants","Duration":"Durée","Speaker":"Haut-parleur","Camera":"Appareil photo","Gallery":"Galerie","Location":"Position","Poll":"Sondage","Event":"Événement","Text":"Texte","Draw":"Dessiner","Music":"Musique","Trim":"Couper","Caption":"Légende","Private":"Privé","Friends of friends":"Amis d'amis","view":"vue","views":"vues","Following list is private":"La liste des abonnements est privée","Listen":"Écouter"},"de":{"Rooms":"Räume","Settings":"Einstellungen","Language":"Sprache","Search":"Suchen","Message":"Nachricht","Send":"Senden","Close":"Schließen","Back":"Zurück","Cancel":"Abbrechen","Delete":"Löschen","Edit":"Bearbeiten","Save":"Speichern","Saved":"Gespeichert","Yes":"Ja","No":"Nein","Profile":"Profil","Edit profile":"Profil bearbeiten","Share profile":"Profil teilen","Follow":"Folgen","Following":"Folge ich","Followers":"Follower","Likes":"Gefällt mir","Views":"Aufrufe","Like":"Gefällt mir","Comment":"Kommentieren","Comments":"Kommentare","Share":"Teilen","Repost":"Erneut posten","last seen":"zuletzt gesehen","Last seen":"Zuletzt gesehen","today":"heute","Yesterday":"Gestern","Today":"Heute","Add friend":"Freund hinzufügen","Friends":"Freunde","Friend requests":"Freundschaftsanfragen","Accept":"Annehmen","Reject":"Ablehnen","Block":"Blockieren","Unblock":"Entsperren","Report":"Melden","Mute":"Stumm","Unmute":"Ton an","Pin":"Anheften","Unpin":"Lösen","Reply":"Antworten","Copy":"Kopieren","Forward":"Weiterleiten","Group":"Gruppe","Groups":"Gruppen","New group":"Neue Gruppe","Create group":"Gruppe erstellen","Add people":"Personen hinzufügen","Members":"Mitglieder","Owner":"Eigentümer","Privacy":"Privatsphäre","Notifications":"Benachrichtigungen","Account":"Konto","Help":"Hilfe","Logout":"Abmelden","Login":"Anmelden","Sign up":"Registrieren","Email":"E-Mail","Password":"Passwort","Username":"Benutzername","City":"Stadt","About":"Info","Photo":"Foto","Voice message":"Sprachnachricht","Call":"Anruf","Video call":"Videoanruf","Voice call":"Sprachanruf","Ringing":"Klingelt","Calling":"Ruft an","End call":"Anruf beenden","My status":"Mein Status","Post video":"Video posten","Watch video":"Video ansehen","New video":"Neues Video","Everyone":"Alle","Friends only":"Nur Freunde","Only me":"Nur ich","Nobody":"Niemand","Hidden chats":"Versteckte Chats","Hide chat":"Chat verstecken","Unhide chat":"Chat anzeigen","Wallpaper":"Hintergrund","Theme":"Design","Storage and data":"Speicher und Daten","Appearance":"Aussehen","Sound and vibration":"Ton und Vibration","Download app":"App herunterladen","Add a caption":"Bildunterschrift hinzufügen","Who can see my status?":"Wer kann meinen Status sehen?","Last seen & online":"Zuletzt gesehen & online","Read receipts":"Lesebestätigungen","Seen":"Gesehen","Delivered":"Zugestellt","Upload":"Hochladen","Download":"Herunterladen","Retry":"Erneut versuchen","Add":"Hinzufügen","Remove":"Entfernen","Change":"Ändern","Done":"Fertig","Next":"Weiter","Skip":"Überspringen","Allow":"Erlauben","Not now":"Nicht jetzt","Open":"Öffnen","View profile":"Profil ansehen","Send request":"Anfrage senden","Request sent":"Anfrage gesendet","Archive":"Archivieren","Archived":"Archiviert","Search people":"Personen suchen","Type a message":"Nachricht schreiben","No chats yet":"Noch keine Chats","No videos yet":"Noch keine Videos","Account info":"Kontoinfo","Help and info":"Hilfe und Info","Contact support":"Support kontaktieren","Vibration pattern":"Vibrationsmuster","Mute rooms":"Räume stummschalten","Hide following list":"Folge-Liste verstecken","Secret emoji":"Geheimes Emoji","Set secret emoji":"Geheimes Emoji festlegen","Change secret emoji":"Geheimes Emoji ändern","Emoji saved":"Emoji gespeichert","Chat hidden":"Chat versteckt","Chat unhidden":"Chat angezeigt","No hidden chats":"Keine versteckten Chats","Delete chat?":"Chat löschen?","Delete all chat (for everyone)":"Gesamten Chat löschen (für alle)","New message":"Neue Nachricht","Voice message sent":"Sprachnachricht gesendet","Photo sent":"Foto gesendet","Video sent":"Video gesendet","Sticker sent":"Sticker gesendet","Sending voice":"Sprache wird gesendet","Sending video":"Video wird gesendet","Sending photo":"Foto wird gesendet","Add a caption…":"Bildunterschrift hinzufügen…","Message…":"Nachricht…","Search…":"Suchen…","Loading":"Lädt","Please wait":"Bitte warten","Something went wrong":"Etwas ist schiefgelaufen","Try again":"Erneut versuchen","Joined":"Beigetreten","Left":"Verlassen","Make admin":"Zum Admin machen","Remove from group":"Aus Gruppe entfernen","Leave group":"Gruppe verlassen","Group info":"Gruppeninfo","Room info":"Rauminfo","Edit group":"Gruppe bearbeiten","Edit room":"Raum bearbeiten","Description":"Beschreibung","Create":"Erstellen","Select":"Auswählen","Selected":"Ausgewählt","All":"Alle","None":"Keine","On":"Ein","Off":"Aus","Default":"Standard","Monetize":"Monetarisieren","Earn":"Verdienen","Invite friends":"Freunde einladen","Share app":"App teilen","Rate app":"App bewerten","Terms":"Bedingungen","Privacy policy":"Datenschutzrichtlinie","Blocked contacts":"Blockierte Kontakte","Security":"Sicherheit","Two-step verification":"Zwei-Schritt-Verifizierung","Change password":"Passwort ändern","Delete account":"Konto löschen","My profile":"Mein Profil","Edit Profile":"Profil bearbeiten","Post videos":"Videos posten","For You":"Für dich","Following feed":"Folge ich","Trending":"Trends","Go live":"Live gehen","Gift":"Geschenk","Coins":"Münzen","Wallet":"Geldbörse","History":"Verlauf","Favourites":"Favoriten","Favorites":"Favoriten","Recent":"Zuletzt","Viewed":"Gesehen","Updates":"Aktualisierungen","Channels":"Kanäle","Communities":"Communitys","Calls":"Anrufe","Missed":"Verpasst","Incoming":"Eingehend","Outgoing":"Ausgehend","Duration":"Dauer","Speaker":"Lautsprecher","Microphone":"Mikrofon","Camera":"Kamera","Gallery":"Galerie","Document":"Dokument","Location":"Standort","Contact":"Kontakt","Poll":"Umfrage","Event":"Veranstaltung","Draw":"Zeichnen","Music":"Musik","Trim":"Zuschneiden","Caption":"Bildunterschrift","Audience":"Zielgruppe","Public":"Öffentlich","Private":"Privat","Friends of friends":"Freunde von Freunden","view":"Aufruf","views":"Aufrufe","Following list is private":"Die Folge-Liste ist privat","Listen":"Anhören"},"pt":{"Chats":"Conversas","Videos":"Vídeos","Rooms":"Salas","Settings":"Configurações","Language":"Idioma","Search":"Pesquisar","Message":"Mensagem","Send":"Enviar","Close":"Fechar","Back":"Voltar","Cancel":"Cancelar","Delete":"Excluir","Edit":"Editar","Save":"Salvar","Saved":"Salvo","Yes":"Sim","No":"Não","Profile":"Perfil","Edit profile":"Editar perfil","Share profile":"Compartilhar perfil","Follow":"Seguir","Following":"Seguindo","Followers":"Seguidores","Likes":"Curtidas","Views":"Visualizações","Like":"Curtir","Comment":"Comentar","Comments":"Comentários","Share":"Compartilhar","Repost":"Republicar","last seen":"visto por último","Last seen":"Visto por último","today":"hoje","Yesterday":"Ontem","Today":"Hoje","Add friend":"Adicionar amigo","Friends":"Amigos","Friend requests":"Pedidos de amizade","Accept":"Aceitar","Reject":"Recusar","Block":"Bloquear","Unblock":"Desbloquear","Report":"Denunciar","Mute":"Silenciar","Unmute":"Ativar som","Pin":"Fixar","Unpin":"Desfixar","Reply":"Responder","Copy":"Copiar","Forward":"Encaminhar","Group":"Grupo","Groups":"Grupos","New group":"Novo grupo","Create group":"Criar grupo","Add people":"Adicionar pessoas","Members":"Membros","Owner":"Proprietário","Privacy":"Privacidade","Notifications":"Notificações","Account":"Conta","Help":"Ajuda","Logout":"Sair","Login":"Entrar","Sign up":"Cadastrar-se","Email":"E-mail","Password":"Senha","Name":"Nome","Username":"Nome de usuário","City":"Cidade","About":"Sobre","Photo":"Foto","Video":"Vídeo","Voice message":"Mensagem de voz","Call":"Chamada","Video call":"Chamada de vídeo","Voice call":"Chamada de voz","Ringing":"Chamando","Calling":"Ligando","End call":"Encerrar chamada","My status":"Meu status","Post video":"Publicar vídeo","Watch video":"Assistir ao vídeo","New video":"Novo vídeo","Everyone":"Todos","Friends only":"Somente amigos","Only me":"Somente eu","Nobody":"Ninguém","Hidden chats":"Conversas ocultas","Hide chat":"Ocultar conversa","Unhide chat":"Mostrar conversa","Wallpaper":"Papel de parede","Theme":"Tema","Storage and data":"Armazenamento e dados","Appearance":"Aparência","Sound and vibration":"Som e vibração","Download app":"Baixar aplicativo","Upgrade":"Fazer upgrade","Add a caption":"Adicionar legenda","Who can see my status?":"Quem pode ver meu status?","Last seen & online":"Visto por último e online","Read receipts":"Confirmações de leitura","Seen":"Visto","Delivered":"Entregue","Upload":"Enviar","Download":"Baixar","Retry":"Tentar novamente","Add":"Adicionar","Remove":"Remover","Change":"Alterar","Done":"Concluído","Next":"Próximo","Skip":"Pular","Allow":"Permitir","Not now":"Agora não","Open":"Abrir","View profile":"Ver perfil","Send request":"Enviar pedido","Request sent":"Pedido enviado","Archive":"Arquivar","Archived":"Arquivadas","Search people":"Pesquisar pessoas","Type a message":"Digite uma mensagem","No chats yet":"Ainda não há conversas","No videos yet":"Ainda não há vídeos","Account info":"Informações da conta","Help and info":"Ajuda e informações","Contact support":"Falar com o suporte","Vibration pattern":"Padrão de vibração","Mute rooms":"Silenciar salas","Hide following list":"Ocultar lista de seguidos","Secret emoji":"Emoji secreto","Set secret emoji":"Definir emoji secreto","Change secret emoji":"Alterar emoji secreto","Emoji saved":"Emoji salvo","Chat hidden":"Conversa ocultada","Chat unhidden":"Conversa exibida","No hidden chats":"Sem conversas ocultas","Delete chat?":"Excluir conversa?","Delete all chat (for everyone)":"Excluir toda a conversa (para todos)","New message":"Nova mensagem","Voice message sent":"Mensagem de voz enviada","Photo sent":"Foto enviada","Video sent":"Vídeo enviado","Sticker sent":"Figurinha enviada","Sending voice":"Enviando voz","Sending video":"Enviando vídeo","Sending photo":"Enviando foto","Add a caption…":"Adicionar legenda…","Message…":"Mensagem…","Search…":"Pesquisar…","Loading":"Carregando","Please wait":"Aguarde","Something went wrong":"Algo deu errado","Try again":"Tentar novamente","Joined":"Entrou","Left":"Saiu","Admin":"Administrador","Make admin":"Tornar administrador","Remove from group":"Remover do grupo","Leave group":"Sair do grupo","Group info":"Informações do grupo","Room info":"Informações da sala","Edit group":"Editar grupo","Edit room":"Editar sala","Description":"Descrição","Create":"Criar","Select":"Selecionar","Selected":"Selecionado","All":"Todos","None":"Nenhum","On":"Ativado","Off":"Desativado","Default":"Padrão","Version":"Versão","Monetize":"Monetizar","Earn":"Ganhar","Invite friends":"Convidar amigos","Share app":"Compartilhar aplicativo","Rate app":"Avaliar aplicativo","Terms":"Termos","Privacy policy":"Política de privacidade","Blocked contacts":"Contatos bloqueados","Security":"Segurança","Two-step verification":"Verificação em duas etapas","Change password":"Alterar senha","Delete account":"Excluir conta","My profile":"Meu perfil","Edit Profile":"Editar perfil","Post videos":"Publicar vídeos","For You":"Para você","Following feed":"Seguindo","Trending":"Em alta","Live":"Ao vivo","Go live":"Entrar ao vivo","Gift":"Presente","Coins":"Moedas","Wallet":"Carteira","History":"Histórico","Favourites":"Favoritos","Favorites":"Favoritos","Recent":"Recentes","Viewed":"Vistos","Updates":"Atualizações","Channels":"Canais","Communities":"Comunidades","Calls":"Chamadas","Missed":"Perdidas","Incoming":"Recebidas","Outgoing":"Realizadas","Duration":"Duração","Speaker":"Alto-falante","Microphone":"Microfone","Camera":"Câmera","Gallery":"Galeria","Document":"Documento","Location":"Localização","Contact":"Contato","Poll":"Enquete","Event":"Evento","Sticker":"Figurinha","Text":"Texto","Draw":"Desenhar","Music":"Música","Trim":"Cortar","Caption":"Legenda","Audience":"Público","Public":"Público","Private":"Privado","Friends of friends":"Amigos de amigos","view":"visualização","views":"visualizações","Following list is private":"A lista de seguidos é privada","Listen":"Ouvir"},"tr":{"Chats":"Sohbetler","Status":"Durum","Videos":"Videolar","Rooms":"Odalar","Settings":"Ayarlar","Language":"Dil","Search":"Ara","Message":"Mesaj","Send":"Gönder","Close":"Kapat","Back":"Geri","Cancel":"İptal","Delete":"Sil","Edit":"Düzenle","Save":"Kaydet","Saved":"Kaydedildi","Yes":"Evet","No":"Hayır","Profile":"Profil","Edit profile":"Profili düzenle","Share profile":"Profili paylaş","Follow":"Takip et","Following":"Takip ediliyor","Followers":"Takipçiler","Likes":"Beğeniler","Views":"Görüntülenmeler","Like":"Beğen","Comment":"Yorum yap","Comments":"Yorumlar","Share":"Paylaş","Repost":"Yeniden paylaş","Online":"Çevrimiçi","online":"çevrimiçi","last seen":"son görülme","Last seen":"Son görülme","today":"bugün","Yesterday":"Dün","Today":"Bugün","Add friend":"Arkadaş ekle","Friends":"Arkadaşlar","Friend requests":"Arkadaşlık istekleri","Accept":"Kabul et","Reject":"Reddet","Block":"Engelle","Unblock":"Engeli kaldır","Report":"Şikayet et","Mute":"Sessize al","Unmute":"Sesi aç","Pin":"Sabitle","Unpin":"Sabitlemeyi kaldır","Reply":"Yanıtla","Copy":"Kopyala","Forward":"İlet","Group":"Grup","Groups":"Gruplar","New group":"Yeni grup","Create group":"Grup oluştur","Add people":"Kişi ekle","Members":"Üyeler","Owner":"Sahip","Privacy":"Gizlilik","Notifications":"Bildirimler","Account":"Hesap","Help":"Yardım","Logout":"Çıkış yap","Login":"Giriş yap","Sign up":"Kaydol","Email":"E-posta","Password":"Şifre","Name":"Ad","Username":"Kullanıcı adı","City":"Şehir","About":"Hakkında","Photo":"Fotoğraf","Voice message":"Sesli mesaj","Call":"Arama","Video call":"Görüntülü arama","Voice call":"Sesli arama","Ringing":"Çalıyor","Calling":"Aranıyor","End call":"Aramayı bitir","My status":"Durumum","Post video":"Video yayınla","Watch video":"Videoyu izle","New video":"Yeni video","Everyone":"Herkes","Friends only":"Yalnızca arkadaşlar","Only me":"Yalnızca ben","Nobody":"Hiç kimse","Hidden chats":"Gizli sohbetler","Hide chat":"Sohbeti gizle","Unhide chat":"Sohbeti göster","Wallpaper":"Duvar kağıdı","Theme":"Tema","Storage and data":"Depolama ve veriler","Appearance":"Görünüm","Sound and vibration":"Ses ve titreşim","Download app":"Uygulamayı indir","Upgrade":"Yükselt","Add a caption":"Açıklama ekle","Who can see my status?":"Durumumu kimler görebilir?","Last seen & online":"Son görülme ve çevrimiçi","Read receipts":"Okundu bilgisi","Seen":"Görüldü","Delivered":"İletildi","Upload":"Yükle","Download":"İndir","Retry":"Tekrar dene","Add":"Ekle","Remove":"Kaldır","Change":"Değiştir","Done":"Bitti","Next":"İleri","Skip":"Atla","Allow":"İzin ver","Not now":"Şimdi değil","Open":"Aç","View profile":"Profili gör","Send request":"İstek gönder","Request sent":"İstek gönderildi","Archive":"Arşivle","Archived":"Arşivlenenler","Search people":"Kişi ara","Type a message":"Mesaj yaz","No chats yet":"Henüz sohbet yok","No videos yet":"Henüz video yok","Account info":"Hesap bilgisi","Help and info":"Yardım ve bilgi","Contact support":"Destekle iletişime geç","Vibration pattern":"Titreşim deseni","Mute rooms":"Odaları sessize al","Hide following list":"Takip listesini gizle","Secret emoji":"Gizli emoji","Set secret emoji":"Gizli emoji ayarla","Change secret emoji":"Gizli emojiyi değiştir","Emoji saved":"Emoji kaydedildi","Chat hidden":"Sohbet gizlendi","Chat unhidden":"Sohbet gösterildi","No hidden chats":"Gizli sohbet yok","Delete chat?":"Sohbet silinsin mi?","Delete all chat (for everyone)":"Tüm sohbeti sil (herkes için)","New message":"Yeni mesaj","Voice message sent":"Sesli mesaj gönderildi","Photo sent":"Fotoğraf gönderildi","Video sent":"Video gönderildi","Sticker sent":"Çıkartma gönderildi","Sending voice":"Ses gönderiliyor","Sending video":"Video gönderiliyor","Sending photo":"Fotoğraf gönderiliyor","Add a caption…":"Açıklama ekle…","Message…":"Mesaj…","Search…":"Ara…","Loading":"Yükleniyor","Please wait":"Lütfen bekleyin","Something went wrong":"Bir şeyler ters gitti","Try again":"Tekrar dene","Joined":"Katıldı","Left":"Ayrıldı","Admin":"Yönetici","Make admin":"Yönetici yap","Remove from group":"Gruptan çıkar","Leave group":"Gruptan ayrıl","Group info":"Grup bilgisi","Room info":"Oda bilgisi","Edit group":"Grubu düzenle","Edit room":"Odayı düzenle","Description":"Açıklama","Create":"Oluştur","Select":"Seç","Selected":"Seçildi","All":"Tümü","None":"Hiçbiri","On":"Açık","Off":"Kapalı","Default":"Varsayılan","Version":"Sürüm","Monetize":"Para kazanma","Earn":"Kazan","Invite friends":"Arkadaşları davet et","Share app":"Uygulamayı paylaş","Rate app":"Uygulamayı değerlendir","Terms":"Şartlar","Privacy policy":"Gizlilik politikası","Blocked contacts":"Engellenen kişiler","Security":"Güvenlik","Two-step verification":"İki adımlı doğrulama","Change password":"Şifreyi değiştir","Delete account":"Hesabı sil","My profile":"Profilim","Edit Profile":"Profili düzenle","Post videos":"Video yayınla","For You":"Senin için","Following feed":"Takip edilenler","Trending":"Gündem","Live":"Canlı","Go live":"Canlı yayına başla","Gift":"Hediye","Coins":"Jetonlar","Wallet":"Cüzdan","History":"Geçmiş","Favourites":"Favoriler","Favorites":"Favoriler","Recent":"Son","Viewed":"Görülenler","Updates":"Güncellemeler","Channels":"Kanallar","Communities":"Topluluklar","Calls":"Aramalar","Missed":"Cevapsız","Incoming":"Gelen","Outgoing":"Giden","Duration":"Süre","Speaker":"Hoparlör","Microphone":"Mikrofon","Camera":"Kamera","Gallery":"Galeri","Document":"Belge","Location":"Konum","Contact":"Kişi","Poll":"Anket","Event":"Etkinlik","Sticker":"Çıkartma","Text":"Metin","Draw":"Çiz","Music":"Müzik","Trim":"Kırp","Caption":"Açıklama","Audience":"Kitle","Public":"Herkese açık","Private":"Özel","Friends of friends":"Arkadaşların arkadaşları","view":"görüntülenme","views":"görüntülenme","Following list is private":"Takip listesi gizli","Listen":"Dinle"},"id":{"Chats":"Chat","Videos":"Video","Rooms":"Ruangan","Settings":"Pengaturan","Language":"Bahasa","Search":"Cari","Message":"Pesan","Send":"Kirim","Close":"Tutup","Back":"Kembali","Cancel":"Batal","Delete":"Hapus","Save":"Simpan","Saved":"Tersimpan","Yes":"Ya","No":"Tidak","Profile":"Profil","Edit profile":"Edit profil","Share profile":"Bagikan profil","Follow":"Ikuti","Following":"Mengikuti","Followers":"Pengikut","Likes":"Suka","Views":"Dilihat","Like":"Suka","Comment":"Komentar","Comments":"Komentar","Share":"Bagikan","Repost":"Posting ulang","last seen":"terakhir dilihat","Last seen":"Terakhir dilihat","today":"hari ini","Yesterday":"Kemarin","Today":"Hari ini","Add friend":"Tambah teman","Friends":"Teman","Friend requests":"Permintaan pertemanan","Accept":"Terima","Reject":"Tolak","Block":"Blokir","Unblock":"Buka blokir","Report":"Laporkan","Mute":"Bisukan","Unmute":"Bunyikan","Pin":"Sematkan","Unpin":"Lepas sematan","Reply":"Balas","Copy":"Salin","Forward":"Teruskan","Group":"Grup","Groups":"Grup","New group":"Grup baru","Create group":"Buat grup","Add people":"Tambah orang","Members":"Anggota","Owner":"Pemilik","Privacy":"Privasi","Notifications":"Notifikasi","Account":"Akun","Help":"Bantuan","Logout":"Keluar","Login":"Masuk","Sign up":"Daftar","Password":"Kata sandi","Name":"Nama","Username":"Nama pengguna","City":"Kota","About":"Tentang","Photo":"Foto","Voice message":"Pesan suara","Call":"Panggilan","Video call":"Panggilan video","Voice call":"Panggilan suara","Ringing":"Berdering","Calling":"Memanggil","End call":"Akhiri panggilan","My status":"Status saya","Post video":"Posting video","Watch video":"Tonton video","New video":"Video baru","Everyone":"Semua orang","Friends only":"Hanya teman","Only me":"Hanya saya","Nobody":"Tidak ada","Hidden chats":"Chat tersembunyi","Hide chat":"Sembunyikan chat","Unhide chat":"Tampilkan chat","Theme":"Tema","Storage and data":"Penyimpanan dan data","Appearance":"Tampilan","Sound and vibration":"Suara dan getaran","Download app":"Unduh aplikasi","Add a caption":"Tambahkan keterangan","Who can see my status?":"Siapa yang dapat melihat status saya?","Last seen & online":"Terakhir dilihat & online","Read receipts":"Tanda dibaca","Seen":"Dilihat","Delivered":"Terkirim","Upload":"Unggah","Download":"Unduh","Retry":"Coba lagi","Add":"Tambah","Remove":"Hapus","Change":"Ubah","Done":"Selesai","Next":"Berikutnya","Skip":"Lewati","Allow":"Izinkan","Not now":"Nanti saja","Open":"Buka","View profile":"Lihat profil","Send request":"Kirim permintaan","Request sent":"Permintaan terkirim","Archive":"Arsipkan","Archived":"Diarsipkan","Search people":"Cari orang","Type a message":"Ketik pesan","No chats yet":"Belum ada chat","No videos yet":"Belum ada video","Account info":"Info akun","Help and info":"Bantuan dan info","Contact support":"Hubungi dukungan","Vibration pattern":"Pola getaran","Mute rooms":"Bisukan ruangan","Hide following list":"Sembunyikan daftar mengikuti","Secret emoji":"Emoji rahasia","Set secret emoji":"Atur emoji rahasia","Change secret emoji":"Ubah emoji rahasia","Emoji saved":"Emoji tersimpan","Chat hidden":"Chat disembunyikan","Chat unhidden":"Chat ditampilkan","No hidden chats":"Tidak ada chat tersembunyi","Delete chat?":"Hapus chat?","Delete all chat (for everyone)":"Hapus semua chat (untuk semua)","New message":"Pesan baru","Voice message sent":"Pesan suara terkirim","Photo sent":"Foto terkirim","Video sent":"Video terkirim","Sticker sent":"Stiker terkirim","Sending voice":"Mengirim suara","Sending video":"Mengirim video","Sending photo":"Mengirim foto","Add a caption…":"Tambahkan keterangan…","Message…":"Pesan…","Search…":"Cari…","Loading":"Memuat","Please wait":"Harap tunggu","Something went wrong":"Terjadi kesalahan","Try again":"Coba lagi","Joined":"Bergabung","Left":"Keluar","Make admin":"Jadikan admin","Remove from group":"Keluarkan dari grup","Leave group":"Keluar grup","Group info":"Info grup","Room info":"Info ruangan","Edit group":"Edit grup","Edit room":"Edit ruangan","Description":"Deskripsi","Create":"Buat","Select":"Pilih","Selected":"Dipilih","All":"Semua","None":"Tidak ada","On":"Aktif","Off":"Nonaktif","Version":"Versi","Monetize":"Monetisasi","Earn":"Hasilkan","Invite friends":"Undang teman","Share app":"Bagikan aplikasi","Rate app":"Nilai aplikasi","Terms":"Ketentuan","Privacy policy":"Kebijakan privasi","Blocked contacts":"Kontak terblokir","Security":"Keamanan","Two-step verification":"Verifikasi dua langkah","Change password":"Ubah kata sandi","Delete account":"Hapus akun","My profile":"Profil saya","Edit Profile":"Edit profil","Post videos":"Posting video","For You":"Untuk Anda","Following feed":"Mengikuti","Live":"Langsung","Go live":"Mulai live","Gift":"Hadiah","Coins":"Koin","Wallet":"Dompet","History":"Riwayat","Favourites":"Favorit","Favorites":"Favorit","Recent":"Terbaru","Viewed":"Dilihat","Updates":"Pembaruan","Channels":"Saluran","Communities":"Komunitas","Calls":"Panggilan","Missed":"Tak terjawab","Incoming":"Masuk","Outgoing":"Keluar","Duration":"Durasi","Microphone":"Mikrofon","Camera":"Kamera","Gallery":"Galeri","Document":"Dokumen","Location":"Lokasi","Contact":"Kontak","Poll":"Jajak pendapat","Event":"Acara","Sticker":"Stiker","Text":"Teks","Draw":"Gambar","Music":"Musik","Trim":"Potong","Caption":"Keterangan","Audience":"Audiens","Public":"Publik","Private":"Pribadi","Friends of friends":"Teman dari teman","view":"dilihat","views":"dilihat","Following list is private":"Daftar mengikuti bersifat pribadi","Listen":"Dengarkan"},"ru":{"Chats":"Чаты","Status":"Статус","Videos":"Видео","Rooms":"Комнаты","Settings":"Настройки","Language":"Язык","Search":"Поиск","Message":"Сообщение","Send":"Отправить","Close":"Закрыть","Back":"Назад","Cancel":"Отмена","Delete":"Удалить","Edit":"Изменить","Save":"Сохранить","Saved":"Сохранено","Yes":"Да","No":"Нет","Profile":"Профиль","Edit profile":"Изменить профиль","Share profile":"Поделиться профилем","Follow":"Подписаться","Following":"Подписки","Followers":"Подписчики","Likes":"Лайки","Views":"Просмотры","Like":"Нравится","Comment":"Комментировать","Comments":"Комментарии","Share":"Поделиться","Repost":"Репост","Online":"В сети","online":"в сети","last seen":"был(а) недавно","Last seen":"Был(а) недавно","today":"сегодня","Yesterday":"Вчера","Today":"Сегодня","Add friend":"Добавить друга","Friends":"Друзья","Friend requests":"Заявки в друзья","Accept":"Принять","Reject":"Отклонить","Block":"Заблокировать","Unblock":"Разблокировать","Report":"Пожаловаться","Mute":"Без звука","Unmute":"Включить звук","Pin":"Закрепить","Unpin":"Открепить","Reply":"Ответить","Copy":"Копировать","Forward":"Переслать","Group":"Группа","Groups":"Группы","New group":"Новая группа","Create group":"Создать группу","Add people":"Добавить людей","Members":"Участники","Owner":"Владелец","Privacy":"Конфиденциальность","Notifications":"Уведомления","Account":"Аккаунт","Help":"Помощь","Logout":"Выйти","Login":"Войти","Sign up":"Регистрация","Email":"Эл. почта","Password":"Пароль","Name":"Имя","Username":"Имя пользователя","City":"Город","About":"О себе","Photo":"Фото","Video":"Видео","Voice message":"Голосовое сообщение","Call":"Звонок","Video call":"Видеозвонок","Voice call":"Голосовой звонок","Ringing":"Звонит","Calling":"Вызов","End call":"Завершить звонок","My status":"Мой статус","Post video":"Опубликовать видео","Watch video":"Смотреть видео","New video":"Новое видео","Everyone":"Все","Friends only":"Только друзья","Only me":"Только я","Nobody":"Никто","Hidden chats":"Скрытые чаты","Hide chat":"Скрыть чат","Unhide chat":"Показать чат","Wallpaper":"Обои","Theme":"Тема","Storage and data":"Хранилище и данные","Appearance":"Внешний вид","Sound and vibration":"Звук и вибрация","Download app":"Скачать приложение","Upgrade":"Улучшить","Add a caption":"Добавить подпись","Who can see my status?":"Кто может видеть мой статус?","Last seen & online":"Был(а) недавно и в сети","Read receipts":"Отчёты о прочтении","Seen":"Просмотрено","Delivered":"Доставлено","Upload":"Загрузить","Download":"Скачать","Retry":"Повторить","Add":"Добавить","Remove":"Убрать","Change":"Изменить","Done":"Готово","Next":"Далее","Skip":"Пропустить","Allow":"Разрешить","Not now":"Не сейчас","Open":"Открыть","View profile":"Смотреть профиль","Send request":"Отправить заявку","Request sent":"Заявка отправлена","Archive":"Архивировать","Archived":"Архив","Search people":"Поиск людей","Type a message":"Введите сообщение","No chats yet":"Пока нет чатов","No videos yet":"Пока нет видео","Account info":"Информация об аккаунте","Help and info":"Помощь и информация","Contact support":"Связаться с поддержкой","Vibration pattern":"Тип вибрации","Mute rooms":"Заглушить комнаты","Hide following list":"Скрыть список подписок","Secret emoji":"Секретный эмодзи","Set secret emoji":"Установить секретный эмодзи","Change secret emoji":"Изменить секретный эмодзи","Emoji saved":"Эмодзи сохранён","Chat hidden":"Чат скрыт","Chat unhidden":"Чат показан","No hidden chats":"Нет скрытых чатов","Delete chat?":"Удалить чат?","Delete all chat (for everyone)":"Удалить весь чат (для всех)","New message":"Новое сообщение","Voice message sent":"Голосовое сообщение отправлено","Photo sent":"Фото отправлено","Video sent":"Видео отправлено","Sticker sent":"Стикер отправлен","Sending voice":"Отправка голоса","Sending video":"Отправка видео","Sending photo":"Отправка фото","Add a caption…":"Добавить подпись…","Message…":"Сообщение…","Search…":"Поиск…","Loading":"Загрузка","Please wait":"Подождите","Something went wrong":"Что-то пошло не так","Try again":"Попробовать снова","Joined":"Присоединился","Left":"Покинул","Admin":"Администратор","Make admin":"Сделать администратором","Remove from group":"Удалить из группы","Leave group":"Покинуть группу","Group info":"Информация о группе","Room info":"Информация о комнате","Edit group":"Изменить группу","Edit room":"Изменить комнату","Description":"Описание","Create":"Создать","Select":"Выбрать","Selected":"Выбрано","All":"Все","None":"Нет","On":"Вкл.","Off":"Выкл.","Default":"По умолчанию","Version":"Версия","Premium":"Премиум","Monetize":"Монетизация","Earn":"Зарабатывать","Invite friends":"Пригласить друзей","Share app":"Поделиться приложением","Rate app":"Оценить приложение","Terms":"Условия","Privacy policy":"Политика конфиденциальности","Blocked contacts":"Заблокированные контакты","Security":"Безопасность","Two-step verification":"Двухэтапная проверка","Change password":"Изменить пароль","Delete account":"Удалить аккаунт","My profile":"Мой профиль","Edit Profile":"Изменить профиль","Post videos":"Публиковать видео","For You":"Для вас","Following feed":"Подписки","Trending":"В тренде","Live":"Эфир","Go live":"Начать эфир","Gift":"Подарок","Coins":"Монеты","Wallet":"Кошелёк","History":"История","Favourites":"Избранное","Favorites":"Избранное","Recent":"Недавние","Viewed":"Просмотренные","Updates":"Обновления","Channels":"Каналы","Communities":"Сообщества","Calls":"Звонки","Missed":"Пропущенные","Incoming":"Входящие","Outgoing":"Исходящие","Duration":"Длительность","Speaker":"Динамик","Microphone":"Микрофон","Camera":"Камера","Gallery":"Галерея","Document":"Документ","Location":"Местоположение","Contact":"Контакт","Poll":"Опрос","Event":"Событие","Sticker":"Стикер","Emoji":"Эмодзи","Text":"Текст","Draw":"Рисовать","Music":"Музыка","Trim":"Обрезать","Caption":"Подпись","Audience":"Аудитория","Public":"Публичный","Private":"Личный","Friends of friends":"Друзья друзей","view":"просмотр","views":"просмотры","Following list is private":"Список подписок скрыт","Listen":"Слушать"}};
const I18N_SORTED={};
for(const l in I18N)I18N_SORTED[l]=Object.entries(I18N[l]).sort((a,b)=>b[0].length-a[0].length);
/* v106: ek hi pass — output dobara scan nahi hota, is liye
   'Logout karo?' -> 'Log out?' sahi rehta hai, 'People out?' nahi banta.
   @username / naam ke andar wala lafz bhi nahi badalta. */
const _trEsc=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
let _trCache={lang:null,re:null,map:null};
function trText(t){
 if(!t||LANG==='ur'||!/[A-Za-z]/.test(t))return t;
 if(_trCache.lang!==LANG){
  const dict=LANG==='en'?{}:(I18N[LANG]||{});
  const map=new Map();
  for(const [a,b] of TR_SORTED)map.set(a,dict[b]||b);
  for(const [a,b] of (I18N_SORTED[LANG]||[]))if(!map.has(a))map.set(a,b);
  const keys=[...map.keys()].sort((a,b)=>b.length-a.length);
  _trCache={lang:LANG,map,
   re:new RegExp('(?<![A-Za-z0-9_@])('+keys.map(_trEsc).join('|')+')(?![A-Za-z0-9_])','g')};
 }
 return t.replace(_trCache.re,m=>_trCache.map.get(m)??m);
}
const TR_SKIP='.msglink,.bubble,.msgbody,.vcap,.vtext,.vpostcap,.cpbio,.prof-bio,.sender,.name,.cpname,.prof-name,.row .preview,.chatname,.gname,.rname,.hu-msg,.hu-top b,.vcbody,.vcname,.waname,.glast,.ovitem,.vscap,.pinbar,.vuser,.cpuser,.prof-user,.vsbio,.vscelluser,.fptitle,.mention,.edmentions b,.edmentions small,.uptagrow b,.uptagrow small';
function applyLang(root){
 if(LANG==='ur'||!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 const nodes=[];let n;while(n=walker.nextNode())nodes.push(n);
 for(const node of nodes){
  const el=node.parentElement;if(!el)continue;
  if(el.closest('script,style,textarea'))continue;
  if(el.closest(TR_SKIP))continue;
  const t=node.nodeValue;if(!t||!t.trim())continue;
  const nt=trText(t);if(nt!==t)node.nodeValue=nt;
 }
 root.querySelectorAll?.('[placeholder],[aria-label],[title]').forEach(el=>{
  if(el.closest(TR_SKIP))return;
  for(const at of ['placeholder','aria-label','title']){
   const v=el.getAttribute(at);if(v){const nv=trText(v);if(nv!==v)el.setAttribute(at,nv)}
  }});
}
{
 const mo=new MutationObserver(muts=>{
  for(const m of muts){
   if(m.type==='characterData'){
    const nd=m.target;
    if(nd.parentElement&&!nd.parentElement.closest('script,style,textarea')&&!nd.parentElement.closest(TR_SKIP)){
     const nt=trText(nd.nodeValue);if(nt!==nd.nodeValue)nd.nodeValue=nt;
    }
    continue;
   }
   for(const nd of m.addedNodes){
    if(nd.nodeType===1)applyLang(nd);
    else if(nd.nodeType===3&&nd.parentElement&&!nd.parentElement.closest(TR_SKIP)){
     const nt=trText(nd.nodeValue);if(nt!==nd.nodeValue)nd.nodeValue=nt;
    }
   }
  }});
 const startMo=()=>{applyLang(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true})};
 if(document.body)startMo();else document.addEventListener('DOMContentLoaded',startMo);
}

const CFG={...(window.GUPSHUP_CONFIG||{}),...savedCfg};
let sb=null,user=null,me=null,tab='chats',view=null,profiles={},friends=[],requests=[],blocks=[],blockedBy=[],convs={},groups=[],myGroups=[],statuses=[],channel=null,presence={};
let deliveredOk=true,heartbeatT=null,statusViews=[],viewsOk=true,statusCleanedAt=0;
let statusLikes=[],likesOk=true;
let msgReactions=[],reactionsOk=true;
let roomMeta={},adminBans=[],adminOk=true;
const OWNER_USERNAME='ali45631';
const isAdminP=p=>!!p&&(p.is_admin===true||p.username===OWNER_USERNAME);
const iAmAdmin=()=>isAdminP(me);
const ownerBadge=p=>isAdminP(p)?' <span class="ownerbadge"> Owner</span>':'';
const banOf=(scope,sid,uid,kinds)=>adminBans.find(b=>b.scope===scope&&String(b.scope_id)===String(sid)&&b.user_id===uid&&(!kinds||kinds.includes(b.kind)));
const iAmBanned=(scope,sid)=>!!banOf(scope,sid,me?.id,['ban','kick']);
const iAmMuted=(scope,sid)=>!!banOf(scope,sid,me?.id,['mute']);
/* v131: sirf-admin chat setting. Asal column admins_only hai (SQL
   supabase/group-admins-only-v131.sql); SQL lagne se pehle setting
   description ke aakhir mein chhupe nishan se chalti hai, jo screen
   par kabhi nahi dikhta. Dono jagah likha jata hai. */
const AO_MARK='[gupshup:admins-only]';
const descClean=d=>String(d||'').replace(AO_MARK,'').trim();
const adminsOnlyOf=o=>!!o&&(o.admins_only===true||String(o.description||'').includes(AO_MARK));
const descWithAO=(d,on)=>{const c=descClean(d);return on?(c?c+'\n':'')+AO_MARK:c};
function chatLocked(v){
 if(!v||(v.kind!=='group'&&v.kind!=='room'))return false;
 if(iAmAdmin())return false;
 if(v.kind==='group'){const g=groups.find(x=>x.id===v.id);
  return adminsOnlyOf(g)&&g?.owner!==me?.id}
 return adminsOnlyOf(roomMeta[v.id])}
async function setAdminsOnly(kind,id,on){
 const table=kind==='group'?'groups':'rooms';
 const cur=kind==='group'?groups.find(x=>x.id===id):roomMeta[id];
 const description=descWithAO(cur?.description,on);
 let r=await sb.from(table).update({admins_only:on,description}).eq('id',id);
 if(r.error)r=await sb.from(table).update({description}).eq('id',id);
 if(r.error&&kind==='room'){ /* city room ki row abhi bani hi na ho */
  const title=cur?.title||id.replace('city:','')+' Room';
  const k=id==='pakistan'?'country':id==='world'?'world':'city';
  r=await sb.from('rooms').upsert({id,title,kind:k,description});
  if(!r.error)await sb.from('rooms').update({admins_only:on}).eq('id',id);}
 return !r.error}
let chatFilter='all',searchQ='',addQ='',allFriendships=[],lastByConv={},unreadByConv={},lastByGroup={},unreadByGroup={},groupMembers={},groupChip='';
const CITIES=['Peshawar','Hangu','Kohat','Bannu','Dera Ismail Khan','Mardan','Swabi','Nowshera','Charsadda','Abbottabad','Mansehra','Mingora','Swat','Dir','Chitral','Karak','Lakki Marwat','Tank','Haripur','Buner','Shangla','Battagram','Malakand','Bajaur','Mohmand','Khyber','Kurram','Orakzai','North Waziristan','South Waziristan','Karachi','Hyderabad','Sukkur','Larkana','Mirpurkhas','Nawabshah','Jacobabad','Shikarpur','Khairpur','Thatta','Badin','Dadu','Lahore','Islamabad','Rawalpindi','Faisalabad','Multan','Gujranwala','Sialkot','Bahawalpur','Sargodha','Sheikhupura','Jhang','Rahim Yar Khan','Gujrat','Kasur','Okara','Sahiwal','Wah Cantt','Dera Ghazi Khan','Muzaffargarh','Khanewal','Vehari','Pakpattan','Attock','Chakwal','Jhelum','Khushab','Mianwali','Bhakkar','Layyah','Rajanpur','Toba Tek Singh','Hafizabad','Mandi Bahauddin','Narowal','Lodhran','Bahawalnagar','Quetta','Gwadar','Turbat','Khuzdar','Chaman','Zhob','Loralai','Sibi','Mastung','Pishin','Muzaffarabad','Mirpur','Kotli','Rawalakot','Bagh','Gilgit','Skardu','Hunza','Chilas','Astore','Ghizer'];
/* v77: chhote sheher bhi list mein + apna sheher khud likhne ka option.
   Jo sheher chune/likhe, woh khud-ba-khud usi sheher ke room mein hota hai. */
const normCity=c=>{const t=String(c||'').trim().replace(/\s+/g,' ');
 const hit=CITIES.find(x=>x.toLowerCase()===t.toLowerCase());
 return hit||t.replace(/\b\w/g,ch=>ch.toUpperCase())};
const cityRoomId=c=>'city:'+normCity(c).toLowerCase();
function cityFieldHtml(id,current){
 const cur=current?normCity(current):'';
 const inList=CITIES.includes(cur);
 return `<select id="${id}">${CITIES.map(c=>`<option ${c===cur?'selected':''}>${c}</option>`).join('')}
  <option value="__custom" ${cur&&!inList?'selected':''}> Apna sheher khud likho</option></select>
  <input id="${id}Custom" placeholder="Apne sheher ka naam likho, maslan Hangu" maxlength="40"
   value="${cur&&!inList?esc(cur):''}" style="margin-top:8px;display:${cur&&!inList?'block':'none'}">`;
}
function bindCityField(id){
 const sel=$('#'+id),inp=$('#'+id+'Custom');if(!sel||!inp)return;
 sel.onchange=()=>{inp.style.display=sel.value==='__custom'?'block':'none';
  if(sel.value==='__custom')inp.focus()};
}
function cityFieldValue(id){
 const sel=$('#'+id);if(!sel)return '';
 if(sel.value==='__custom')return normCity($('#'+id+'Custom')?.value||'');
 return sel.value;
}
const ownerProfile=()=>Object.values(profiles).find(p=>isAdminP(p))||null;
const I={
 chat:'<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5z"/>',
 status:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8a9.2 9.2 0 1 0 9.2 9.2" stroke-dasharray="4 3.4"/>',
 rooms:'<circle cx="9" cy="8" r="3.4"/><path d="M2.8 20c.8-3.4 3.2-5 6.2-5s5.4 1.6 6.2 5"/><circle cx="17.5" cy="9" r="2.7"/><path d="M16.5 15.2c2.4.3 4 1.8 4.7 4.8"/>',
 gear:'<circle cx="12" cy="12" r="3.2"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3 1a7 7 0 0 0-2-1.2L14.2 3h-4l-.4 2.7a7 7 0 0 0-2 1.2l-2.3-1-2 3.4 2 1.5A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.4 2.3-1a7 7 0 0 0 2 1.2l.4 2.7h4l.4-2.7a7 7 0 0 0 2-1.2l2.3 1 2-3.4-2-1.5c.1-.4.1-.8.1-1.2z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.6-4.6"/>',
 dots:'<circle cx="12" cy="5" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.7" fill="currentColor" stroke="none"/>',
 compose:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
 back:'<path d="M19 12H5m6-7-7 7 7 7"/>',
 phone:'<path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
 video:'<rect x="2.5" y="6" width="13" height="12" rx="2.5"/><path d="m15.5 10.5 6-3.5v10l-6-3.5"/>',
 emoji:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/><circle cx="9" cy="9.5" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="9.5" r="1" fill="currentColor" stroke="none"/>',
 clip:'<path d="m20.5 12.5-8.7 8.7a5.2 5.2 0 0 1-7.4-7.4l8.5-8.5a3.5 3.5 0 0 1 4.9 4.9l-8.4 8.4a1.7 1.7 0 0 1-2.4-2.4l7.6-7.6"/>',
 mic:'<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3.5"/>',
 micfill:'<rect x="9.1" y="2.6" width="5.8" height="11.2" rx="2.9" fill="currentColor" stroke="none"/><path d="M5.7 11a6.3 6.3 0 0 0 12.6 0" stroke-width="2.15"/><path d="M12 17.3v3.6" stroke-width="2.15"/>',
 sendfill:'<path fill="currentColor" stroke="none" d="M3.4 20.4 21.85 12 3.4 3.6l-.01 6.53L14.2 12 3.39 13.87z"/>',
 trash:'<path d="M4 7h16M9.5 7V4.8A.8.8 0 0 1 10.3 4h3.4a.8.8 0 0 1 .8.8V7M6.5 7l.9 12.2A1.8 1.8 0 0 0 9.2 21h5.6a1.8 1.8 0 0 0 1.8-1.8L17.5 7M10 11v6M14 11v6"/>',
 stopfill:'<rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="currentColor" stroke="none"/>',
 playfill:'<path fill="currentColor" stroke="none" d="M8 5.4v13.2c0 .9 1 1.5 1.8 1L19.6 13a1.15 1.15 0 0 0 0-2L9.8 4.4C9 3.9 8 4.5 8 5.4z"/>',
 pausefill:'<rect x="6.5" y="5" width="4" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.5" y="5" width="4" height="14" rx="1.2" fill="currentColor" stroke="none"/>',
 send:'<path d="M21.5 2.5 11 13"/><path d="M21.5 2.5 15 21.5l-4-8.5-8.5-4Z"/>',
 camera:'<path d="M4 8h3l2-2.5h6L17 8h3a1.5 1.5 0 0 1 1.5 1.5V19A1.5 1.5 0 0 1 20 20.5H4A1.5 1.5 0 0 1 2.5 19V9.5A1.5 1.5 0 0 1 4 8z"/><circle cx="12" cy="14" r="3.6"/>',
 lock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
 bell:'<path d="M18 16.5H6c1.2-1.6 2-2.6 2-6a4 4 0 0 1 8 0c0 3.4.8 4.4 2 6zM10 20a2.2 2.2 0 0 0 4 0"/>',
 chatset:'<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5z"/>',
 storage:'<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
 block:'<circle cx="12" cy="12" r="9"/><path d="m5.8 5.8 12.4 12.4"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.3A2.6 2.6 0 1 1 12 12.5V14"/><circle cx="12" cy="17.2" r="1" fill="currentColor" stroke="none"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1-3.8 4-5.5 7.5-5.5s6.5 1.7 7.5 5.5"/>',
 adduser:'<circle cx="10" cy="8" r="3.6"/><path d="M3.5 20c.9-3.4 3.4-5 6.5-5 1.5 0 2.9.4 4 1.2M18.5 15v6M15.5 18h6"/>',
 group:'<circle cx="9" cy="8" r="3.4"/><path d="M2.8 20c.8-3.4 3.2-5 6.2-5s5.4 1.6 6.2 5"/><circle cx="17.5" cy="9" r="2.7"/><path d="M16.5 15.2c2.4.3 4 1.8 4.7 4.8"/>',
 check:'<path d="m4.5 12.5 5 5L19.5 7"/>',
 x:'<path d="M5 5l14 14M19 5L5 19"/>',
 key:'<circle cx="8" cy="15.5" r="4.5"/><path d="m11.2 12.3 8.3-8.3M16 7l3 3M13.5 9.5l2.5 2.5"/>',
 sliders:'<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="12" r="2.2"/><circle cx="17" cy="17" r="2.2"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
 download:'<path d="M12 3v11m0 0 4.5-4.5M12 14 7.5 9.5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
 share:'<circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="5.5" r="2.6"/><circle cx="18" cy="18.5" r="2.6"/><path d="m8.3 10.8 7.4-4M8.3 13.2l7.4 4"/>',
 expand:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
 volume:'<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',
 mute:'<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5H4z"/><path d="m16 9.5 5 5m0-5-5 5"/>',
 reply:'<path d="M9 17l-5-5 5-5"/><path d="M4 12h9a7 7 0 0 1 7 7v1"/>',
 pin:'<path d="M9 4h6l-1 7 3 3v2H7v-2l3-3z"/><path d="M12 16v5"/>',
 star:'<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
 eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3.2"/>',
 heartfill:'<path fill="currentColor" stroke="none" d="M12 20.5S3.5 15.3 3.5 9.6A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8.5 2.9c0 5.7-8.5 10.9-8.5 10.9z"/>',
 menu:'<path d="M4 6.5h16M4 12h16M4 17.5h16"/>',
 bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/>',
 bookmark:'<path d="M6.5 3.5h11V21L12 16.8 6.5 21z"/>',
 grid:'<path d="M5 4v16M12 4v16M19 4v16" stroke-width="2.6"/>',
 heart:'<path d="M12 20.5S3.5 15.3 3.5 9.6A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8.5 2.9c0 5.7-8.5 10.9-8.5 10.9z"/>',
 music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
 sticker:'<path d="M14 3H6a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-8z"/><path d="M14 21v-5a2 2 0 0 1 2-2h5"/><circle cx="9.5" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="14.5" cy="10" r="1" fill="currentColor" stroke="none"/><path d="M9 14.5a4 4 0 0 0 6 0"/>',
 pencil:'<path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/><path d="m13.5 6.5 4 4"/>',
 repost:'<path d="m17 2.5 3.5 3.5L17 9.5"/><path d="M3.5 11V9.5A3.5 3.5 0 0 1 7 6h13.5"/><path d="m7 21.5-3.5-3.5L7 14.5"/><path d="M20.5 13v1.5A3.5 3.5 0 0 1 17 18H3.5"/>',
 gallery:'<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><circle cx="8.6" cy="9.6" r="1.7"/><path d="m4.5 17.5 4.8-4.8 3.2 3.2 3-3 4 4"/>',
 composechat:'<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-3-.4-4.2-1.1L3 20l1.1-5.3A8.5 8.5 0 1 1 21 11.5z"/><path d="m15.8 8.2-5.6 5.6-2.2.7.7-2.2 5.6-5.6a1.6 1.6 0 0 1 2.3 0l.2.2a1.6 1.6 0 0 1 0 2.3z"/>',
};
const ic=(n,s=24)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[n]||''}</svg>`;
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),2800)}

/* v73: GupShup jaisa heads-up banner — app khuli ho, kisi bhi tab par,
   message aaye to screen ke upar se slide karke photo+naam+message dikhe.
   Tap = seedha wohi chat, upar/side swipe = band, 4.5s baad khud band. */
let headsEl=null,headsTimer=null;
function headsDismiss(){if(!headsEl)return;const e=headsEl;headsEl=null;clearTimeout(headsTimer);
 e.classList.add('out');setTimeout(()=>e.remove(),300)}
function headsUp(iconHtml,title,body,onTap,actions){
 headsDismiss();
 const e=document.createElement('div');e.className='headsup';e.setAttribute('role','button');
 e.innerHTML=`<div class="hu-main"><div class="hu-ic">${iconHtml}</div><div class="hu-tx"><div class="hu-top"><b>${esc(title)}</b><span>now</span></div><div class="hu-msg">${esc(body)}</div></div></div>`
  +((actions&&actions.length)?`<div class="hu-actions">${actions.map((a,i)=>`<button type="button" data-hu="${i}">${esc(a.label)}</button>`).join('')}</div>`:'');
 if(actions)actions.forEach((a,i)=>{const b=e.querySelector(`[data-hu="${i}"]`);
  if(b)b.addEventListener('pointerdown',ev=>ev.stopPropagation()),
   b.onclick=ev=>{ev.stopPropagation();headsDismiss();a.fn&&a.fn()}});
 document.body.append(e);headsEl=e;
 requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add('in')));
 headsTimer=setTimeout(headsDismiss,(actions&&actions.length)?6500:4500);
 let sx=0,sy=0,dx=0,dy=0,drag=false;
 e.addEventListener('pointerdown',ev=>{drag=true;sx=ev.clientX;sy=ev.clientY;dx=dy=0;
  e.style.transition='none';clearTimeout(headsTimer);try{e.setPointerCapture(ev.pointerId)}catch(_){}});
 e.addEventListener('pointermove',ev=>{if(!drag)return;dx=ev.clientX-sx;dy=ev.clientY-sy;
  e.style.transform=`translate(${dx}px,${Math.min(dy,20)}px)`;
  e.style.opacity=String(Math.max(.25,1-Math.max(Math.abs(dx),-dy)/160))});
 const end=()=>{if(!drag)return;drag=false;e.style.transition='';
  if(dy<-42||Math.abs(dx)>80){headsDismiss();return}
  e.style.transform='';e.style.opacity='';
  if(Math.abs(dx)<8&&Math.abs(dy)<8){headsDismiss();onTap&&onTap();return}
  headsTimer=setTimeout(headsDismiss,3000)};
 e.addEventListener('pointerup',end);e.addEventListener('pointercancel',end);
}
const AVGRADS=['#008069','#0277bd','#8e6e00','#6a4c93','#ad1457','#00796b','#795548','#455a64'];
function avGrad(id){let h=0;for(const c of String(id||''))h=(h*31+c.charCodeAt(0))%997;return AVGRADS[h%AVGRADS.length]}
function av(p,cls=''){if(!p)return `<div class="av ${cls}">?</div>`;const ini=esc((p.name||'?')[0].toUpperCase());
 return `<div class="av ${cls}" style="background:${avGrad(p.id||p.name)}"><span>${ini}</span>${p.photo_url&&canSee(p,'photo')?`<img src="${esc(p.photo_url)}" alt="" loading="lazy" decoding="async" onerror="this.remove()">`:''}</div>`}
function gav(g,cls=''){const icn=g?.icon||'';
 if(/^https?:\/\//.test(icn))return `<div class="av grp ${cls}"><img src="${esc(icn)}" alt="" loading="lazy" decoding="async" onerror="this.remove()"></div>`;
 return `<div class="av grp ${cls}" style="background:${esc(g?.color||'#2a3942')}">${esc(icn)}</div>`}
function time(ts){return new Date(ts).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}
function listTime(ts){const d=new Date(ts),now=new Date(),day=864e5;
 if(d.toDateString()===now.toDateString())return time(ts);
 if(now-d<2*day&&d.getDate()!==now.getDate())return LANG==='ur'?'Kal':'Yesterday';
 if(now-d<7*day)return d.toLocaleDateString([],{weekday:'short'});
 return d.toLocaleDateString([],{day:'2-digit',month:'2-digit',year:'2-digit'})}
function dateLabel(ts){const d=new Date(ts),now=new Date();
 const md=d.toLocaleDateString('en-US',{month:'short',day:'numeric'});
 if(d.toDateString()===now.toDateString())return (LANG==='ur'?'Aaj, ':'Today, ')+md;
 if(now-d<2*864e5)return (LANG==='ur'?'Kal, ':'Yesterday, ')+md;
 return md+', '+d.getFullYear()}
function usernameError(u){u=(u||'').trim().toLowerCase();if(u.length<8)return 'Username kam se kam 8 harf ka ho';if(!/^[a-z0-9_]+$/.test(u))return 'Sirf choti abc, 123 aur _ chalega';if(!/[a-z]/.test(u))return 'Username mein abc (harf) lazmi hai';if(!/[0-9]/.test(u))return 'Username mein 123 (number) lazmi hai';return ''}
function suggestions(name,base){const b=(base||name||'user').toLowerCase().replace(/[^a-z]/g,'').slice(0,10)||'user';const out=[];for(const s of ['786pk','123pk','786khan','123','007pk','786','1234','pk786']){const u=(b+s).slice(0,30);if(!usernameError(u)&&!out.includes(u))out.push(u)}return out.slice(0,5)}
const COLORS=['#f15c6d','#53bdeb','#25d366','#ffb02e','#b388ff','#ff8a65','#4dd0e1','#aed581'];
function nameColor(id){let h=0;for(const c of String(id))h=(h*31+c.charCodeAt(0))%997;return COLORS[h%COLORS.length]}
const APP_V='134';
/* v58: "Naya version" banner BILKUL hata diya (Ali: "New version khatao").
   Koi banner nahi, koi toast nahi, app khud reload bhi nahi hogi.
   Update khamoshi se sirf agli dafa app khulne par lagega: naya service
   worker intezaar karta hai (sw.js mein skipWaiting/clients.claim nahi),
   app band karke dobara kholo to naya version khud chal jata hai.
   version.txt v59 mein '59' kar diya hai (banner wala code hai hi nahi,
   is liye kisi ko banner nahi dikhega). */
if('serviceWorker' in navigator){
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{});
}
/* v109: app shell bilkul fixed — poora page neeche nahi khiskay ga.
   Keyboard khulay to visualViewport jitna chota ho, shell utna hi
   chota ho jata hai (composer keyboard ke upar rehta hai, WhatsApp
   ki tarah), header/nav apni jagah chipkay rehte hain. */
(function(){
 const setV=()=>{try{
  const h=window.visualViewport?window.visualViewport.height:window.innerHeight;
  document.documentElement.style.setProperty('--vvh',Math.round(h)+'px');
  if(window.scrollY||window.scrollX)window.scrollTo(0,0);
 }catch(e){}};
 setV();
 if(window.visualViewport){
  window.visualViewport.addEventListener('resize',setV);
  window.visualViewport.addEventListener('scroll',setV);}
 window.addEventListener('resize',setV);
 window.addEventListener('orientationchange',()=>setTimeout(setV,120));
 window.addEventListener('scroll',()=>{
  if(window.scrollY||window.scrollX)window.scrollTo(0,0)},{passive:true});
})();



/* ===== v13: App Download / Install (PWA) =====
   Login page ke upar aur Settings mein Download button.
   Browser install prompt de to wohi chalega, warna Roman Urdu tareeqa. */
let deferredInstall=null;
const isStandalone=()=>window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;
 document.querySelectorAll('.installwrap').forEach(el=>el.style.display='')});
window.addEventListener('appinstalled',()=>{deferredInstall=null;
 document.querySelectorAll('.installwrap').forEach(el=>el.remove());
 toast('GupShup install ho gayi  Home screen se kholo')});
function installBannerHtml(){
 if(isStandalone())return ''; // pehle se app khuli hai, button ki zaroorat nahi
 return `<div class="installwrap"><button class="installbtn" id="installBtn">
  <span class="install-ic"></span>
  <span class="install-txt"><b>App Download Karo</b><small>Phone ki home screen par GupShup lagao</small></span>
  <span class="install-go">Install ›</span></button></div>`;
}
function installRowHtml(){
 if(isStandalone())return '';
 return `<button class="setcard installwrap" id="installRow"><span class="tile ti-green2" style="font-size:24px"></span>
  <span class="grow"><span class="t">App Download Karo</span><span class="d">Home screen par GupShup app lagao</span></span><span class="chev">›</span></button>`;
}
async function promptInstall(){
 if(isStandalone())return toast('GupShup pehle se install hai ');
 if(deferredInstall){
  const ev=deferredInstall;deferredInstall=null;
  try{ev.prompt();const r=await ev.userChoice;
   if(r&&r.outcome==='accepted')return; // appinstalled par toast aayega
   return toast('Install ruk gaya. Jab chaho Download button daba lena');
  }catch(e){/* neeche tareeqa dikhao */}
 }
 installHelpSheet();
}
function installHelpSheet(){
 const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
 const androidSteps=`<div class="inststep"><span>1</span><p>Upar right side par <b>⋮ (teen nuqte)</b> wala menu dabao</p></div>
 <div class="inststep"><span>2</span><p><b>"Install app"</b> ya <b>"Add to Home screen"</b> chuno</p></div>
 <div class="inststep"><span>3</span><p><b>Install</b> dabao — GupShup ka icon home screen par aa jayega </p></div>`;
 const iosSteps=`<div class="inststep"><span>1</span><p>Neeche <b>Share</b> wala button dabao (chaukor dabba, upar teer)</p></div>
 <div class="inststep"><span>2</span><p><b>"Add to Home Screen"</b> chuno</p></div>
 <div class="inststep"><span>3</span><p><b>Add</b> dabao — GupShup ka icon home screen par aa jayega </p></div>`;
 sheet(`<h3> GupShup App Download Karo</h3>
 <p class="small muted" style="line-height:1.6">App phone ki home screen par lag jayegi. Phir icon dabate hi seedha khulegi.</p>
 <p style="font-weight:800;margin:14px 0 8px">${ios?' iPhone par:':' Android (Chrome) par:'}</p>
 ${ios?iosSteps:androidSteps}
 <p style="font-weight:800;margin:16px 0 8px">${ios?' Android par:':' iPhone par:'}</p>
 ${ios?androidSteps:iosSteps}
 <p class="small muted" style="line-height:1.6;margin-top:14px">Agar "Install app" nazar na aaye to pehle page ko Chrome mein kholo, phir yehi tareeqa karo.</p>
 <button class="btn" id="instOk" style="margin-top:14px">Samajh Gaya</button>`,
 ()=>{$('#instOk').onclick=closeSheet});
}

function setupScreen(){
 app.innerHTML=`<div class="welcome">${installBannerHtml()}<img src="icons/icon-512.png"><h1>Gup<span>Shup</span></h1>
 <p class="muted">App tayyar hai. Asal chat ke liye Supabase ki free keys lagani hain.<br>Password ya service-role key kabhi yahan mat dalna — sirf Project URL aur anon/publishable key.</p>
 <div class="field"><label>Supabase Project URL</label><input id="cfgUrl" placeholder="https://xxxx.supabase.co" value="${esc(CFG.SUPABASE_URL||'')}"></div>
 <div class="field"><label>Anon / Publishable Key</label><input id="cfgKey" placeholder="sb_publishable_..." value="${esc(CFG.SUPABASE_ANON_KEY||'')}"></div>
 <button class="btn" id="cfgSave">Keys Lagao Aur App Chalao</button></div>`;
 $('#cfgSave').onclick=()=>{const u=$('#cfgUrl').value.trim(),k=$('#cfgKey').value.trim();if(!u||!k)return toast('URL aur key dono dalo');
  localStorage.setItem('gupshup_cfg',JSON.stringify({SUPABASE_URL:u,SUPABASE_ANON_KEY:k}));location.reload()};
}
/* ---------- v70: notification se direct reply + GupShup ki apni awaaz ----------
   GupShup ki tarah notification par Reply likh kar wahin se jawab jaye
   aur Mark as read bhi ho. Service worker ko jawab bhejne ke liye login
   ki taaza chabi (access token) chahiye hoti hai — woh sirf is phone ke
   andar IndexedDB mein rakhi jati hai, kahin bahar nahi jati, aur logout
   par mita di jati hai. Token purana ho jaye to jawab line mein khara
   reh kar app khulte hi chala jata hai, ghayab nahi hota.
   Awaaz: app khuli/background ho to GupShup ki apni pehchan wali dhun
   bajti hai. App poori band ho to awaaz phone khud deta hai — koi bhi
   website/PWA band haalat mein apni awaaz nahi baja sakti, ye phone ke
   haath mein hai (GupShup asal app hai, is liye woh kar sakta hai). */
const NOTIF_VIBRATE=[200,100,200];
function swIdb(){
 return new Promise((res,rej)=>{
  const r=indexedDB.open('gupshup-sw',1);
  r.onupgradeneeded=()=>r.result.createObjectStore('kv');
  r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);
 });
}
async function swKvSet(k,v){
 try{const db=await swIdb();
  await new Promise((res,rej)=>{const q=db.transaction('kv','readwrite')
   .objectStore('kv').put(v,k);q.onsuccess=res;q.onerror=()=>rej(q.error)});
 }catch(e){}
}
async function swKvGet(k){
 try{const db=await swIdb();
  return await new Promise((res,rej)=>{const q=db.transaction('kv')
   .objectStore('kv').get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)});
 }catch(e){return undefined}
}
async function swKvDel(k){
 try{const db=await swIdb();
  await new Promise(res=>{const q=db.transaction('kv','readwrite')
   .objectStore('kv').delete(k);q.onsuccess=res;q.onerror=res});
 }catch(e){}
}
async function saveSwAuth(session){
 if(!session?.access_token||!session?.user?.id)return;
 await swKvSet('auth',{token:session.access_token,
  expires_at:session.expires_at||0,user_id:session.user.id,
  url:CFG.SUPABASE_URL,anon:CFG.SUPABASE_ANON_KEY});
}
async function clearSwAuth(){await swKvDel('auth')}
/* v92: chhupayi chats ki list service worker ko do (sirf phone ke andar) */
try{setTimeout(()=>{try{syncSecretKeys()}catch(e){}},1500)}catch(e){}
/* Notification par likha jawab agar us waqt na ja saka ho to app khulte
   hi yahan se chala jata hai. */
async function processNotifQueue(){
 try{
  const q=await swKvGet('queue');
  if(!Array.isArray(q)||!q.length||!me)return;
  await swKvSet('queue',[]);
  for(const it of q){
   if(it.type==='test'){toast('Ye test notification thi — asal message par Reply wahin se chala jayega ');continue}
   if(it.type==='block'&&it.chat){
    if(!blocks.includes(it.chat)){
     const{error}=await sb.from('blocks').insert({blocker:me.id,blocked:it.chat});
     if(!error)blocks.push(it.chat);
    }
    continue;
   }
   if(it.type==='mute'&&(it.chat||it.group)){
    const c=chatPrefs(),k=it.group?'group:'+it.group:'chat:'+it.chat;
    if(!c.muted.includes(k)){c.muted.push(k);saveChatPrefs(c)}
    if(it.group)await sb.from('group_members').update({muted:true})
     .eq('group_id',it.group).eq('user_id',me.id);
    continue;
   }
   if(it.type==='read-group'&&it.group){
    localStorage.setItem('gupshup_group_seen_'+it.group,Date.now());
    unreadByGroup[it.group]=0;continue;
   }
   if(it.type!=='reply'||!it.text)continue;
   let ok=false;
   if(it.group){
    const{error}=await sb.from('group_messages')
     .insert({group_id:it.group,sender:me.id,body:it.text});
    ok=!error;
   }else if(it.chat){
    const cid=Object.keys(convs).find(c=>convs[c].includes(me.id)&&convs[c].includes(it.chat));
    if(cid){
     const{error}=await sb.from('messages')
      .insert({conversation_id:cid,sender:me.id,body:it.text});
     ok=!error;
    }
   }
   toast(ok?'Notification wala jawab bhej diya ':'Jawab nahi gaya, chat khol kar bhejo ');
  }
  if(view&&(view.kind==='chat'||view.kind==='group')&&$('#msgs'))loadMessages();
  else if(!view)render();
 }catch(e){}
}
async function showNotifWithActions(reg,title,opts){
 /* v90: phone jitne actions leta hai utne hi bhejo (Android par aam tor
    par 3) — zyada hon to kuch phones par notification hi ruk jati hai.
    Vibration khaali ho to bhi halki vibration lazmi: bina awaaz/vibration
    ke phone notification ko screen par pop hi nahi karta. */
 opts={icon:'icons/icon-192.png',...opts,badge:'icons/badge-96.png'}; /* v120 har notification par GupShup logo + badge */
 try{const max=(typeof Notification!=='undefined'&&Notification.maxActions)||3;
  if(opts.actions&&opts.actions.length>max)opts={...opts,actions:opts.actions.slice(0,max)};
  if(!opts.vibrate||!opts.vibrate.length)opts={...opts,vibrate:[200,100,200],silent:false};
 }catch(e){}
 try{await reg.showNotification(title,opts)}
 catch(e){const o={...opts};delete o.actions;await reg.showNotification(title,o)}
}
/* v89: WhatsApp walay actions — private: Reply, Block, Mute.
   Group: Reply, Mute. */
function notifActions(kind){
 const reply={action:'reply',type:'text',title:'Reply',placeholder:'Jawab likho…'};
 const mute={action:'mute',title:'Mute'};
 if(kind==='groups')return [reply,mute];
 return [reply,{action:'block',title:'Block'},mute];
}
/* ---------- push notifications (v16): app band ho to bhi notification ---------- */
const VAPID_PUBLIC_KEY='BFlhjhec-fBnH0MIdmgDLCVQSLhQXXHSn0qM52XBprI-ICzKpNIwd1BqFDxU1ZWfNp-rZVNPg3Min94dCb71_ss';
function urlB64ToU8(b64){const pad='='.repeat((4-b64.length%4)%4);
 const raw=atob((b64+pad).replace(/-/g,'+').replace(/_/g,'/'));
 return Uint8Array.from(raw,c=>c.charCodeAt(0));}
function pushSupported(){return 'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window}
async function subscribePush(){
 const reg=await navigator.serviceWorker.ready;
 let sub=await reg.pushManager.getSubscription();
 /* purani subscription kisi aur key se bani ho to nayi subscribe fail hoti
    thi aur khamoshi se notification band rehti thi — pehle saaf karo */
 if(sub){try{
   const oldKey=sub.options&&sub.options.applicationServerKey;
   const want=urlB64ToU8(VAPID_PUBLIC_KEY);
   const same=oldKey&&oldKey.byteLength===want.byteLength&&
     [...new Uint8Array(oldKey)].every((b,i)=>b===want[i]);
   if(!same){await sub.unsubscribe();sub=null}
 }catch(e){}}
 if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:urlB64ToU8(VAPID_PUBLIC_KEY)});
 const j=sub.toJSON();
 const{error}=await sb.from('push_subscriptions').upsert(
  {user_id:me.id,endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth},
  {onConflict:'endpoint'});
 if(error)throw error;
 return sub;
}
async function enablePush(){
 if(!pushSupported()){toast('Is browser mein band-app notification nahi chalta. App home screen par install karke Chrome mein kholo');return false}
 const perm=await Notification.requestPermission().catch(()=>'denied');
 if(perm!=='granted'){toast('Notification ki ijazat nahi mili. Phone Settings → Apps → GupShup/Chrome → Notifications on karo');return false}
 try{
  await subscribePush();
  localStorage.removeItem('gupshup_push_off');
  toast('Notification on ho gayi  App band ho to bhi message ki khabar milegi');
  return true;
 }catch(e){toast('Notification save nahi hui. Internet check karke dobara try karo');return false}
}
async function disablePush(){
 localStorage.setItem('gupshup_push_off','1');
 try{
  const reg=await navigator.serviceWorker.ready;
  const sub=await reg.pushManager.getSubscription();
  if(sub){await sb.from('push_subscriptions').delete().eq('endpoint',sub.endpoint);await sub.unsubscribe()}
 }catch(e){}
 toast('Band-app notification band kar di');
}
/* v32 fix: ijazat pehle se mili ho to subscription KHUD banao+save karo.
   Pehle sirf maujooda subscription save hoti thi — install karke ijazat
   dene wale ka subscription banta hi nahi tha, is liye notification nahi aati thi. */
async function syncPush(){
 try{
  if(!me||!pushSupported()||Notification.permission!=='granted')return;
  if(localStorage.getItem('gupshup_push_off')==='1')return; // user ne khud band ki hai
  await subscribePush();
  if(!settings().notifications.phone){
   const cur=settings();cur.notifications.phone=true;await saveSettings(cur);}
 }catch(e){}
}
async function pushStatusText(){
 if(!pushSupported())return ' Is browser mein band-app notification nahi chalta — app install karke kholo';
 if(Notification.permission==='denied')return ' Ijazat band hai — Phone Settings → Apps → GupShup/Chrome → Notifications ON karo, phir yahan test karo';
 if(Notification.permission!=='granted')return ' Ijazat nahi di — neeche Test dabao, ijazat do';
 try{
  const reg=await navigator.serviceWorker.ready;
  const sub=await reg.pushManager.getSubscription();
  if(!sub)return ' Ijazat hai lekin subscription nahi bani — Test dabao, ban jayegi';
  const{data}=await sb.from('push_subscriptions').select('endpoint').eq('user_id',me.id).eq('endpoint',sub.endpoint);
  return data&&data.length?' Notification ON hai — app band ho to bhi message ki khabar milegi':' Phone par on hai lekin server par save nahi — Test dabao';
 }catch(e){return ' Check nahi ho saka — Test dabao'}
}
async function testPush(){
 if(!await enablePush())return;
 const cur=settings();cur.notifications.phone=true;await saveSettings(cur);
 try{
  const reg=await navigator.serviceWorker.ready;
  /* v87 system awaaz hi bajegi, custom tone saath nahi warna double tung */
  await showNotifWithActions(reg,'GupShup',{body:'Test notification — asal message par neeche Reply likh kar wahin se jawab jayega',
   icon:'icons/icon-192.png',badge:'icons/badge-96.png',vibrate:notifVibrate(),
   tag:'gupshup-test',renotify:true,silent:false,requireInteraction:false,timestamp:Date.now(),actions:notifActions(),data:{test:1}});
 }catch(e){}
 const el=$('#pushStatus');if(el)el.textContent=await pushStatusText();
}
function pushBannerHtml(){
 if(!pushSupported())return '';
 if(localStorage.getItem('gupshup_push_off')==='1')return '';
 const perm=Notification.permission;
 if(perm==='granted'&&settings().notifications.phone)return '';
 if(sessionStorage.getItem('gupshup_push_banner32')==='band'&&perm!=='denied')return '';
 const txt=perm==='denied'
  ?'<b> Notification band hai</b><span>Phone Settings se GupShup ki notification on karo, warna band app mein message ki khabar nahi milegi</span>'
  :'<b> Message ki notification chahiye?</b><span>App band ho to bhi awaaz ke saath message ki khabar milegi</span>';
 return `<div class="pushbanner"><span class="grow">${txt}</span>
  <button class="pushgo" id="pushGo">${perm==='denied'?'Tareeqa':'On Karo'}</button>
  <button class="pushx" id="pushX" aria-label="Band karo">×</button></div>`;
}
function bindPushBanner(){
 const go=$('#pushGo'),x=$('#pushX');
 if(x)x.onclick=()=>{sessionStorage.setItem('gupshup_push_banner32','band');renderChats()};
 if(go)go.onclick=async()=>{
  if(Notification.permission==='denied'){tab='settings';view=null;render();settingsPage('notif');return}
  if(await enablePush()){
   const cur=settings();cur.notifications.phone=true;await saveSettings(cur);}
  renderChats();};
}
/* Notification tap: app khuli ho to seedha usi chat mein jao */
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',async e=>{
 const d=e.data||{};if(d.type!=='open-chat'||!me)return;
 if(d.chat&&profiles[d.chat]){tab='chats';await openChat(d.chat)}
 else if(d.group){const g=groups.find(x=>x.id===d.group);
  if(g){tab='rooms';view={kind:'group',id:g.id,title:g.name};renderView()}}
 else if(d.room){tab='rooms';view={kind:'room',id:d.room,
   title:d.room==='pakistan'?'Pakistan Room':d.room==='world'?'World Room':'City Room'};renderView()}
 else if(d.open==='requests'){tab='chats';view=null;await loadAll();render();requestsSheet()}
 else if(d.open==='status'){tab='status';view=null;await loadAll();render()}
 else if(d.open==='queue'){await processNotifQueue()}
 else if(d.open==='replied'){toast('Jawab bhej diya ');
  if(view&&(view.kind==='chat'||view.kind==='group')&&$('#msgs'))loadMessages();
  loadAll().then(()=>{if(!view)render()})}
});

/* ---------- v32: Android back button GupShup jaisa ----------
   Back: pehle sheet/viewer/menu band, phir chat se list, tab se Chats.
   Chats par back dabane se app restart/login par nahi jati (guard state). */
let navStack=[],navSuppress=false,navReady=false;
const navSnap=()=>JSON.stringify({tab,view:view?{...view,selected:undefined}:null});
const overlayOpen=()=>!!($('#modal')||$('#viewer')||$('#mediaviewer')||$('#mediaprev')||$('#scrim')||$('#reactoverlay')||$('.cropwrap')||$('.cprofile')||$('.vsearch')||$('#selbar'));
function navInit(){
 if(navReady||!me)return;navReady=true;
 try{history.replaceState({gup:1},'',location.pathname+location.search)}catch(e){}
 navStack=[navSnap()];
 try{history.pushState({gup:1},'',location.pathname)}catch(e){}
 setInterval(navWatch,500);
}
function navWatch(){
 if(!me||navSuppress)return;
 const cur=navSnap(),ov=overlayOpen();
 const top=navStack[navStack.length-1];
 if(ov&&top!=='overlay'){navStack.push('overlay');history.pushState({gup:1},'',location.pathname);return}
 if(!ov&&top==='overlay'){navStack.pop();navSuppress=true;history.back();setTimeout(()=>navSuppress=false,60);return}
 if(cur===top)return;
 localStorage.setItem('gupshup_last_nav',cur);
 if(navStack.length>1&&cur===navStack[navStack.length-2]){
  navStack.pop();navSuppress=true;history.back();setTimeout(()=>navSuppress=false,60);return}
 navStack.push(cur);if(navStack.length>60)navStack.shift();
 history.pushState({gup:1},'',location.pathname);
}
window.addEventListener('popstate',()=>{
 if(navSuppress||!me)return;
 if(overlayOpen()){
  if(navStack[navStack.length-1]==='overlay')navStack.pop();
  closeMenu();const hadReact=!!$('#reactbar');closeReactBar();$('.cropwrap')?.remove();
  if($('#mediaprev')){$('#mediaprev').querySelector('video')?.pause();$('#mediaprev').remove();return}
  if($('#mediaviewer')){closeMediaViewer();return}
  if($('.cprofile'))$('.cprofile').remove(); /* profile search ke upar hai */
  else if($('#modal'))closeSheet(); /* sheet viewer ke upar hai — pehle sirf sheet band */
  else if(hadReact&&msgSel){/* sirf emoji patti band, select rehne do */}
  else if(msgSel){exitMsgSelect()}
  else if($('.vsearch')){$('.vsearch').remove();maybeResumeFeed()}
  else if($('#viewer')){closeViewer();render()}
  return}
 if(navStack.length>1){
  navStack.pop();
  let prev=navStack[navStack.length-1];
  if(prev==='overlay'){navStack.pop();prev=navStack[navStack.length-1]}
  try{const o=JSON.parse(prev);tab=o.tab||'chats';view=o.view||null}catch(e){tab='chats';view=null}
  stopActivity();render();return}
 /* Chats (root) par back: app band/restart nahi — guard dobara lagao */
 history.pushState({gup:1},'',location.pathname);
 if(tab!=='chats'||view){tab='chats';view=null;render()}
});
function restoreLastNav(){
 try{
  const o=JSON.parse(localStorage.getItem('gupshup_last_nav')||'null');if(!o)return false;
  if(o.view){
   const v=o.view;
   if(v.kind==='chat'&&profiles[v.other]){tab='chats';view=v;renderView();return true}
   if(v.kind==='group'&&groups.some(g=>g.id===v.id)){tab=o.tab||'rooms';view=v;renderView();return true}
   if(v.kind==='room'){tab='rooms';view=v;renderView();return true}
   return false}
  if(['chats','status','rooms','settings'].includes(o.tab)){tab=o.tab;view=null;render();return true}
 }catch(e){}
 return false;
}
let routedUserId=null,routing=false,instantShown=false;
/* v63: koi loading screen nahi — app cache se foran khulti hai,
   asal data peeche chup chaap refresh hota hai (GupShup ki tarah). */
let lastCacheSave=0;
function saveAppCache(){
 if(!me||Date.now()-lastCacheSave<4000)return;lastCacheSave=Date.now();
 try{const snap={me,profiles,friends,requests,allFriendships,blocks,convs,
   groups,myGroups,groupMembers,statuses,statusViews,statusLikes,roomMeta,
   adminBans,lastByConv,lastByGroup,unreadByConv,unreadByGroup,friendStreaks};
  const j=JSON.stringify(snap);
  if(j.length<1500000)localStorage.setItem('gupshup_cache',j)}catch(e){}}
function restoreAppCache(uid){
 try{const snap=JSON.parse(localStorage.getItem('gupshup_cache')||'null');
  if(!snap||!snap.me||snap.me.id!==uid)return false;
  me=snap.me;profiles=snap.profiles||{};friends=snap.friends||[];
  requests=snap.requests||[];allFriendships=snap.allFriendships||[];
  blocks=snap.blocks||[];convs=snap.convs||{};groups=snap.groups||[];
  myGroups=snap.myGroups||[];groupMembers=snap.groupMembers||{};
  statuses=(snap.statuses||[]).filter(x=>Date.now()-new Date(x.created_at).getTime()<864e5);
  statusViews=snap.statusViews||[];statusLikes=snap.statusLikes||[];
  roomMeta=snap.roomMeta||{};adminBans=snap.adminBans||[];
  lastByConv=snap.lastByConv||{};lastByGroup=snap.lastByGroup||{};
  unreadByConv=snap.unreadByConv||{};unreadByGroup=snap.unreadByGroup||{};friendStreaks=snap.friendStreaks||{};
  return true}catch(e){return false}}
function silentRefreshRender(){
 /* peeche refresh ho gaya — screen tabhi badlo jab banda kuch kar na raha ho */
 if($('#modal')||$('#viewer')||$('.cprofile')||$('.vsearch')||call||msgSel)return;
 if(view&&(view.kind==='chat'||view.kind==='room'||view.kind==='group')){
  if($('#msgIn')?.value.trim())return;
  loadMessages();updateChatSub();return}
 if(view)return;
 const main=$('.main'),top=main?main.scrollTop:0;
 render();
 const m2=$('.main');if(m2&&top)m2.scrollTop=top;
}
async function boot(){
 if(!CFG.SUPABASE_URL||!CFG.SUPABASE_ANON_KEY)return setupScreen();
 // Session phone/browser mein save rehti hai: ek dafa login, phir jab tak
 // khud Logout na karo app seedha khulti hai, login screen nahi aati.
 sb=createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY,{auth:{
  persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,
  storage:window.localStorage}});
 /* v119: pehli screen cache se FORAN — session check aur data peeche.
    WhatsApp ki tarah click karte hi chats dikhen, loading nahi. */
 try{const snap=JSON.parse(localStorage.getItem('gupshup_cache')||'null');
  if(snap&&snap.me&&restoreAppCache(snap.me.id)){
   instantShown=true;applyLook();render();restoreLastNav();navInit();showAppLock();
  }}catch(e){}
 // Google se wapas aane par agar error aaya ho to saaf batao, URL saaf karo.
 const hp=new URLSearchParams(location.hash.replace(/^#/,''));
 const qp=new URLSearchParams(location.search);
 const oauthErr=hp.get('error_description')||qp.get('error_description')||hp.get('error')||qp.get('error');
 if(oauthErr){history.replaceState(null,'',location.pathname);
  setTimeout(()=>toast('Google login nahi hua, email se login kar lo'),600)}
 // Splash (logo) tab tak dikhta hai jab tak session check na ho jaye —
 // login screen ki jhalak kabhi nahi aati.
 const {data}=await sb.auth.getSession();user=data.session?.user||null;
 saveSwAuth(data.session);
 if(location.hash.includes('access_token'))history.replaceState(null,'',location.pathname);
 sb.auth.onAuthStateChange(async(ev,s)=>{
  const uid=s?.user?.id||null;
  if(s)saveSwAuth(s);
  if(ev==='SIGNED_OUT')clearSwAuth();
  if(ev==='TOKEN_REFRESHED'||ev==='USER_UPDATED'){user=s?.user||user;return}
  if(uid===routedUserId&&ev!=='SIGNED_OUT')return; // wahi banda, dobara route nahi
  user=s?.user||null;
  if(ev==='SIGNED_OUT'){routedUserId=null;me=null;view=null;tab='chats';return welcome()}
  await route();
 });
 await route();
}
async function route(){
 if(routing)return;routing=true;
 try{await routeInner()}finally{routing=false}
}
async function routeInner(){
 if(!user){routedUserId=null;return welcome()}
 routedUserId=user.id;
 /* cache hai to app FORAN kholo, data peeche refresh hoga */
 const cached=instantShown&&me&&me.id===user.id?true:restoreAppCache(user.id);
 if(cached&&!instantShown){applyLook();render();restoreLastNav();navInit()}
 const {data}=await sb.from('profiles').select('*').eq('id',user.id).maybeSingle();me=data;
 if(!me||(me.settings&&me.settings.deleted)){
  try{localStorage.removeItem('gupshup_cache')}catch(e){}
  return profileSetup()}
 await loadAll();subscribe();applyLook();saveAppCache();registerDevice();
 try{streakInfo();actBackfill()}catch(e){}
 if(cached)silentRefreshRender();else render();
 /* Notification se khula hai to seedha usi chat/group mein */
 const qp=new URLSearchParams(location.search);
 const chatId=qp.get('chat'),groupId=qp.get('group');
 const deepVideo=qp.get('video'),deepStatus=qp.get('status'),deepUser=(qp.get('user')||'').toLowerCase();
 if(deepVideo||deepStatus||deepUser){history.replaceState(null,'',location.pathname);
  if(deepVideo){tab='videos';view=null;feedMode='foryou';feedQ='';feedFocusId=deepVideo;
   await loadFeed();
   if(!feedVideos.some(v=>v.id===deepVideo)){
    try{const{data}=await sb.from('videos').select('*').eq('id',deepVideo).maybeSingle();
     if(data&&canSeeVideo(data)&&!blocks.includes(data.user_id))feedVideos.unshift(data)}catch(e){}}
   feedLoaded=true;renderVideos()}
  else if(deepStatus){tab='status';view=null;render();
   if(profiles[deepStatus]&&!blocks.includes(deepStatus))openStatus(deepStatus)}
  else{const pu=Object.values(profiles).find(x=>(x.username||'').toLowerCase()===deepUser);
   tab='videos';view=null;render();
   if(pu)openCreatorProfile(pu.id);else toast('Koi banda nahi mila')}}
 else if(qp.get('requests')||qp.get('tab')==='status'||qp.get('tab')==='videos'){history.replaceState(null,'',location.pathname);
  if(qp.get('requests')){tab='chats';view=null;render();requestsSheet()}
  else{tab=qp.get('tab')==='videos'?'videos':'status';view=null;render()}}
 else if(qp.get('room')){history.replaceState(null,'',location.pathname);
  const rid=qp.get('room');tab='rooms';
  view={kind:'room',id:rid,title:rid==='pakistan'?'Pakistan Room':rid==='world'?'World Room':'City Room'};
  renderView()}
 else if(chatId||groupId){history.replaceState(null,'',location.pathname);
  if(chatId&&profiles[chatId]){tab='chats';await openChat(chatId)}
  else if(groupId){const g=groups.find(x=>x.id===groupId);
   if(g){tab='rooms';view={kind:'group',id:g.id,title:g.name};renderView()}}}
 else if(!cached)restoreLastNav();
 navInit();syncPush();processNotifQueue();
}
const GOOGLE_G='<svg width="21" height="21" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>';
function welcome(){
 app.innerHTML=`<div class="welcome">${installBannerHtml()}<img src="icons/icon-512.png"><h1>Gup<span>Shup</span></h1>
 <p style="font-size:19px;font-weight:600;margin:14px 0 4px">GupShup mein khush amdeed</p>
 <p class="muted" style="margin:0 0 4px">Doston se chat karo, status lagao, apne sheher se juro</p>
 <div class="featpills"><span> Chat</span><span> Video Status</span><span> Groups</span><span> City Rooms</span></div>
 <button class="btn googlebtn" id="google" style="margin-top:18px">${GOOGLE_G} Google Se Login Karo</button>
 <div class="ordiv"><span>ya email se</span></div>
 <div class="field"><label>Email</label><input id="em" type="email" autocomplete="email" placeholder="tumhara@email.com"></div>
 <div class="field"><label>Password</label><input id="pw" type="password" autocomplete="current-password" placeholder="Password"></div>
 <button class="btn" id="emGo" style="margin-top:16px">Login Karo</button>
 <button class="btn ghost" id="emNew" style="margin-top:10px">Naya Account Banao</button>
 <p class="small muted" style="margin-top:20px"> Ek dafa login karo, phir app seedha khulegi.<br>Sirf naam aur username dikhega, number nahi</p></div>`;
 const creds=()=>({email:$('#em').value.trim(),password:$('#pw').value});
 const ib=$('#installBtn');if(ib)ib.onclick=promptInstall;
 $('#emGo').onclick=async()=>{const{email,password}=creds();if(!email||!password)return toast('Email aur password likho');
  const r=await sb.auth.signInWithPassword({email,password});if(r.error)toast('Login nahi hua: email ya password ghalat hai')};
 $('#emNew').onclick=async()=>{const{email,password}=creds();if(!email||password.length<6)return toast('Email likho aur password kam se kam 6 harf ka rakho');
  const r=await sb.auth.signUp({email,password});if(r.error)return toast(r.error.message);
  if(!r.data.session)toast('Account ban gaya, ab Login Karo dabao')};
 $('#google').onclick=async()=>{
  const b=$('#google');b.disabled=true;b.style.opacity=.65;
  try{ // Pehle check karo Google login on hai ya nahi, warna error page par na bhejo
   const r=await fetch(CFG.SUPABASE_URL+'/auth/v1/settings',{headers:{apikey:CFG.SUPABASE_ANON_KEY}});
   const st=await r.json().catch(()=>null);
   if(st&&st.external&&st.external.google===false){
    b.disabled=false;b.style.opacity=1;
    return toast('Google login abhi on nahi hua, email se login kar lo')}
  }catch(e){/* check na ho sake to seedha koshish karo */}
  const{error}=await sb.auth.signInWithOAuth({provider:'google',
   options:{redirectTo:location.origin+location.pathname}});
  if(error){b.disabled=false;b.style.opacity=1;
   toast('Google login nahi hua, email se login kar lo')}};
}
function profileSetup(){
 const gname=user.user_metadata?.full_name||user.user_metadata?.name||'';
 app.innerHTML=`<div class="welcome" style="text-align:left"><div style="text-align:center"><img src="icons/icon-512.png" style="width:84px;height:84px"><h1 style="font-size:30px">Gup<span>Shup</span></h1><p class="muted">Apni profile banao</p></div>
 <div class="field"><label>Tumhara naam</label><input id="pName" value="${esc(gname)}" placeholder="Ali"></div>
 <div class="field"><label>Username (8+ harf, abc + 123 lazmi)</label><input id="pUser" placeholder="ali786pk" autocapitalize="none"><div class="err" id="uErr"></div><div class="chips" id="uSug"></div></div>
 <div class="field"><label>Sheher (tum khud apne sheher ke room mein add ho jaoge)</label>${cityFieldHtml('pCity','')}</div>
 <div class="field"><label>Photo (chaaho to)</label>
 <div style="display:flex;align-items:center;gap:14px"><span class="cropprev big" id="pPrev"></span>
 <button type="button" class="btn ghost" id="pPhotoBtn" style="flex:1"> Photo Lagao</button></div>
 <input id="pPhoto" type="file" accept="image/*" hidden></div>
 <button class="btn" id="pSave" style="margin-top:14px">Account Tayyar Karo</button></div>`;
 const check=async()=>{const u=$('#pUser').value.trim().toLowerCase();let e=usernameError(u);$('#uSug').innerHTML='';
  if(!e){const{data}=await sb.from('profiles').select('id').eq('username',u).maybeSingle();if(data)e='Ye username pehle se liya hua hai'}
  $('#uErr').textContent=e;$('#uErr').className=e?'err':'ok';if(!e)$('#uErr').textContent=' Ye username khaali hai';
  if(e){$('#uSug').innerHTML=suggestions($('#pName').value,u).map(s=>`<button class="chip" data-u="${s}">@${s}</button>`).join('');
   document.querySelectorAll('#uSug .chip').forEach(b=>b.onclick=()=>{$('#pUser').value=b.dataset.u;check()})}return !e};
 $('#pUser').oninput=()=>check();
 bindCityField('pCity');
 let pBlob=null;
 $('#pPhotoBtn').onclick=()=>$('#pPhoto').click();
 $('#pPhoto').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  const b=await cropPhoto(f);if(!b)return;pBlob=b;
  const pv=$('#pPrev');pv.textContent='';pv.style.backgroundImage=`url(${URL.createObjectURL(b)})`;
  $('#pPhotoBtn').textContent=' Photo Badlo'};
 $('#pSave').onclick=async()=>{if(!$('#pName').value.trim())return toast('Naam likho');if(!await check())return toast('Username theek karo');
  let photo_url=user.user_metadata?.avatar_url||null;
  if(pBlob){photo_url=await uploadPhoto(pBlob);if(!photo_url)return}
  const city=cityFieldValue('pCity');
  if(!city)return toast('Apne sheher ka naam likho');
  const{error}=await sb.from('profiles').upsert({id:user.id,name:$('#pName').value.trim(),username:$('#pUser').value.trim().toLowerCase(),city,photo_url,about:'',settings:{...DEFSET,privacy:{...DEFSET.privacy,referredBy:(localStorage.getItem('gupshup_ref')||'')}}});
  if(error)return toast(error.message);
  await sb.from('rooms').upsert({id:cityRoomId(city),title:city+' Room',kind:'city'},{onConflict:'id',ignoreDuplicates:true});
  toast('Khush amdeed GupShup mein!');await route()};
}
/* ---------- photo cropper (GupShup style) ---------- */
function cropClamp(st,stage,iw,ih){
 const rot=((st.rot%180)+180)%180===90;
 const w=(rot?ih:iw)*st.scale,h=(rot?iw:ih)*st.scale;
 const mx=Math.max(0,(w-stage)/2),my=Math.max(0,(h-stage)/2);
 st.ox=Math.min(mx,Math.max(-mx,st.ox));
 st.oy=Math.min(my,Math.max(-my,st.oy));
 return st;
}
window.__gupCropClamp=cropClamp;
async function loadCropImage(file){
 try{return await createImageBitmap(file,{imageOrientation:'from-image'})}catch(e){}
 try{return await createImageBitmap(file)}catch(e){}
 return await new Promise((res,rej)=>{
  const url=URL.createObjectURL(file),img=new Image();
  img.onload=()=>{URL.revokeObjectURL(url);res(img)};
  img.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('bad image'))};
  img.src=url;
 });
}
async function cropPhoto(file,title){
 if(!file)return null;
 if(file.type&&!file.type.startsWith('image/')&&!/heic|heif/i.test(file.name||'')){
  toast('Ye photo nahi hai. Gallery se koi photo chuno');return null}
 let bmp;
 try{bmp=await loadCropImage(file)}catch(e){
  toast('Ye photo nahi khuli. Dusri photo try karo, JPG ya PNG wali');return null}
 const iw=bmp.width,ih=bmp.height;
 if(!iw||!ih){toast('Ye photo nahi khuli. Dusri photo try karo');return null}
 return await new Promise(resolve=>{
  const stage=Math.min(window.innerWidth-32,420,window.innerHeight-300);
  const S=Math.max(240,stage);
  const minScale=S/Math.min(iw,ih);
  const st={scale:minScale,ox:0,oy:0,rot:0};
  const wrap=document.createElement('div');wrap.className='cropwrap';
  wrap.innerHTML=`<div class="crophead"><button class="cropbtn ghost" id="cropCancel"> Cancel</button>
   <div class="croptitle">${esc(title||'Photo Crop Karo')}</div>
   <button class="cropbtn" id="cropDone"> Lagao</button></div>
   <div class="cropstage"><canvas id="cropCv"></canvas></div>
   <p class="crophint">Ungli se photo ghumao · do ungliyon se bara/chota karo</p>
   <div class="cropctl"><span></span>
    <input type="range" id="cropZoom" min="100" max="400" value="100">
    <button class="croprot" id="cropRot" aria-label="Photo ghumao">⟳</button></div>
   <div class="cropprevrow"><span class="cropprev" id="cropPrev"></span>
    <span class="small muted">Profile mein aisi dikhegi</span></div>`;
  document.body.append(wrap);
  const cv=wrap.querySelector('#cropCv'),ctx=cv.getContext('2d');
  const dpr=Math.min(2,window.devicePixelRatio||1);
  cv.width=S*dpr;cv.height=S*dpr;cv.style.width=S+'px';cv.style.height=S+'px';
  const prev=wrap.querySelector('#cropPrev');
  const zoom=wrap.querySelector('#cropZoom');
  function drawInto(c,size,forOutput){
   const k=size/S;
   c.save();
   c.fillStyle='#04101f';c.fillRect(0,0,size,size);
   c.translate(size/2+st.ox*k,size/2+st.oy*k);
   c.rotate(st.rot*Math.PI/180);
   c.scale(st.scale*k,st.scale*k);
   c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
   c.drawImage(bmp,-iw/2,-ih/2,iw,ih);
   c.restore();
   if(!forOutput){
    c.save();c.scale(dpr,dpr);
    c.beginPath();c.rect(0,0,S,S);c.arc(S/2,S/2,S/2,0,Math.PI*2,true);
    c.fillStyle='rgba(2,8,18,.72)';c.fill('evenodd');
    c.beginPath();c.arc(S/2,S/2,S/2-1.5,0,Math.PI*2);
    c.strokeStyle='#1ee06a';c.lineWidth=3;c.stroke();
    c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=1;
    for(const f of[1/3,2/3]){
     c.beginPath();c.moveTo(S*f,S*.08);c.lineTo(S*f,S*.92);c.stroke();
     c.beginPath();c.moveTo(S*.08,S*f);c.lineTo(S*.92,S*f);c.stroke()}
    c.restore();
   }
  }
  let prevTimer=0;
  function draw(){
   cropClamp(st,S,iw,ih);
   ctx.setTransform(1,0,0,1,0,0);
   drawInto(ctx,S*dpr,false);
   zoom.value=Math.round(st.scale/minScale*100);
   clearTimeout(prevTimer);
   prevTimer=setTimeout(()=>{
    const pc=document.createElement('canvas');pc.width=pc.height=128;
    drawInto(pc.getContext('2d'),128,true);
    prev.style.backgroundImage=`url(${pc.toDataURL('image/jpeg',.85)})`;
   },60);
  }
  function zoomAt(cx,cy,newScale){
   newScale=Math.min(minScale*4,Math.max(minScale,newScale));
   const r=newScale/st.scale;
   st.ox=cx-(cx-st.ox)*r;st.oy=cy-(cy-st.oy)*r;st.scale=newScale;draw();
  }
  const pointers=new Map();let pinchD=0,pinchMid=null;
  cv.addEventListener('pointerdown',e=>{
   cv.setPointerCapture(e.pointerId);
   pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
   if(pointers.size===2){
    const p=[...pointers.values()];
    pinchD=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);
    pinchMid={x:(p[0].x+p[1].x)/2,y:(p[0].y+p[1].y)/2};
   }
  });
  cv.addEventListener('pointermove',e=>{
   if(!pointers.has(e.pointerId))return;
   const old=pointers.get(e.pointerId);
   pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
   if(pointers.size===1){
    st.ox+=e.clientX-old.x;st.oy+=e.clientY-old.y;draw();
   }else if(pointers.size===2){
    const p=[...pointers.values()];
    const d=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);
    const mid={x:(p[0].x+p[1].x)/2,y:(p[0].y+p[1].y)/2};
    const rect=cv.getBoundingClientRect();
    if(pinchD>0)zoomAt(mid.x-rect.left-S/2,mid.y-rect.top-S/2,st.scale*d/pinchD);
    if(pinchMid){st.ox+=mid.x-pinchMid.x;st.oy+=mid.y-pinchMid.y;draw()}
    pinchD=d;pinchMid=mid;
   }
  });
  const endP=e=>{pointers.delete(e.pointerId);if(pointers.size<2){pinchD=0;pinchMid=null}};
  cv.addEventListener('pointerup',endP);
  cv.addEventListener('pointercancel',endP);
  cv.addEventListener('wheel',e=>{
   e.preventDefault();
   const rect=cv.getBoundingClientRect();
   zoomAt(e.clientX-rect.left-S/2,e.clientY-rect.top-S/2,
    st.scale*(e.deltaY<0?1.08:0.92));
  },{passive:false});
  zoom.oninput=()=>zoomAt(0,0,minScale*zoom.value/100);
  wrap.querySelector('#cropRot').onclick=()=>{st.rot=(st.rot+90)%360;draw()};
  function close(val){
   wrap.remove();document.removeEventListener('keydown',onKey);
   if(bmp.close)bmp.close();
   resolve(val);
  }
  function onKey(e){if(e.key==='Escape')close(null)}
  document.addEventListener('keydown',onKey);
  wrap.querySelector('#cropCancel').onclick=()=>close(null);
  wrap.querySelector('#cropDone').onclick=()=>{
   const out=document.createElement('canvas');out.width=out.height=512;
   drawInto(out.getContext('2d'),512,true);
   out.toBlob(b=>{
    if(!b){toast('Photo save nahi hui, dobara try karo');return}
    close(new File([b],'profile-photo.jpg',{type:'image/jpeg'}));
   },'image/jpeg',.9);
  };
  draw();
 });
}

/* v99: video conversion aur awaaz offset wala purana system khatam.
   Video asal file direct jati hai, jaisi bheji waisi pohanchti hai. */
/* v99: progress screen par NAHI — upar se screen neeche kheenchne par
   notification shade mein, WhatsApp ki tarah. Khamosh notification
   (silent, koi awaaz/vibration nahi, renotify nahi), ek hi tag se
   update hoti hai, kaam khatam/cancel par khud hat jati hai.
   Cancel button bhi usi notification mein hai. */
const shadeJobs=new Map();
function makeCancelToken(){return{cancelled:false,abort:null,
 cancel(){this.cancelled=true;try{this.abort&&this.abort()}catch(e){}}}}
const fmtMB=b=>{const mb=b/1048576;return (mb>=10?mb.toFixed(0):mb.toFixed(1))+' MB'};
async function shadeShow(job){
 try{
  if(!('serviceWorker' in navigator)||!('Notification' in window))return;
  if(Notification.permission!=='granted')return;
  const reg=await navigator.serviceWorker.ready;
  if(!shadeJobs.has(job.id))return;
  const pct=job.pct;
  const body=pct==null?trText('Tayyar ho raha hai…')
   :(job.total?fmtMB(job.loaded||0)+' / '+fmtMB(job.total)+' · ':'')+pct+'%'
    +(job.total&&pct<100?' · '+fmtMB(Math.max(0,job.total-(job.loaded||0)))+(LANG==='ur'?' baaki':' left'):'');
  const opts={body,icon:'icons/icon-192.png',badge:'icons/badge-96.png',
   tag:'gupshup-progress-'+job.id,renotify:false,silent:true,
   requireInteraction:false,timestamp:Date.now(),
   data:{url:'./',progressId:job.id}};
  if(job.cancel)opts.actions=[{action:'cancel-upload',title:'Cancel'}];
  try{await reg.showNotification(trText(job.label),opts)}
  catch(e){delete opts.actions;try{await reg.showNotification(trText(job.label),opts)}catch(e2){}}
 }catch(e){}
}
function shadeProg(id,label,pct,opts={}){
 let job=shadeJobs.get(id);
 if(!job){job={id,label,pct:null,loaded:0,total:0,cancel:null,lastAt:0,lastPct:-1};
  shadeJobs.set(id,job)}
 job.label=label;
 job.pct=pct==null?null:Math.max(0,Math.min(100,Math.round(pct)));
 if(opts.loaded!=null)job.loaded=opts.loaded;
 if(opts.total!=null)job.total=opts.total;
 if(opts.cancel)job.cancel=opts.cancel;
 const now=Date.now();
 /* har % par nayi notification nahi — tag se wahi update, aur throttle */
 if(now-job.lastAt<1200&&job.pct!==100&&Math.abs((job.pct??-1)-job.lastPct)<3)return;
 job.lastAt=now;job.lastPct=job.pct??-1;
 shadeShow(job);
}
async function shadeClose(id){
 try{
  if(!('serviceWorker' in navigator))return;
  const reg=await navigator.serviceWorker.ready;
  const ns=await reg.getNotifications({tag:'gupshup-progress-'+id});
  ns.forEach(n=>n.close());
 }catch(e){}
}
function shadeDone(id){shadeJobs.delete(id);shadeClose(id)}
function shadeFail(id){shadeDone(id)} /* screen par koi patti nahi, fail bubble par dikhega */
function shadeCancel(id){const j=shadeJobs.get(id);if(j&&j.cancel)j.cancel();shadeDone(id)}
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',e=>{
 const d=e.data||{};if(d.type==='cancel-progress'&&d.id)shadeCancel(d.id)});

async function uploadPhoto(f,prefix='',opts={}){
 const label=prefix.startsWith('status-')?'Status upload ho raha hai'
  :prefix.startsWith('voice-')?'Voice bhej rahe hain'
  :prefix.startsWith('cover-')?'Cover lag raha hai':'Photo upload ho rahi hai';
 const url=await uploadWithProgress(f,prefix,opts.onProgress||null,label,opts);
 if(!url&&!(opts.token&&opts.token.cancelled))toast('Upload nahi hua, dobara try karo');
 return url;
}
async function loadAll(){
 /* v119 speed: rooms + blockedBy bhi isi round mein, pehle baad mein alag thay */
 const [pr,fr,bl,cm,gr,gm,st,rm,bb,fo,fe]=await Promise.all([
  sb.from('profiles').select('*'),sb.from('friendships').select('*').or(`requester.eq.${me.id},addressee.eq.${me.id}`),
  sb.from('blocks').select('*').eq('blocker',me.id),sb.from('conversation_members').select('*'),
  sb.from('groups').select('*').order('created_at',{ascending:false}),sb.from('group_members').select('*'),
  sb.from('statuses').select('*').gte('created_at',new Date(Date.now()-864e5).toISOString()).order('created_at',{ascending:false}),
  sb.from('rooms').select('*'),sb.from('blocks').select('blocker').eq('blocked',me.id),
  sb.from('follows').select('following_id').eq('follower_id',me.id),
  sb.from('follows').select('follower_id').eq('following_id',me.id)]);
 if(fo&&!fo.error)myFollows=(fo.data||[]).map(x=>x.following_id);
 if(fe&&!fe.error)myFollowers=(fe.data||[]).map(x=>x.follower_id);
 if(rm&&!rm.error)roomMeta=Object.fromEntries((rm.data||[]).map(r=>[r.id,r]));
 if(bb&&!bb.error)blockedBy=(bb.data||[]).map(b=>b.blocker);
 if(adminOk){try{const ab=await sb.from('admin_bans').select('*');if(ab.error)adminOk=false;else adminBans=ab.data||[]}catch(e){adminOk=false}}
 profiles=Object.fromEntries((pr.data||[]).map(p=>[p.id,p]));me=profiles[me.id]||me;
 const all=fr.data||[];allFriendships=all;friends=all.filter(f=>f.status==='accepted');requests=all.filter(f=>f.status==='pending'&&f.addressee===me.id);
 blocks=(bl.data||[]).map(b=>b.blocked);groups=gr.data||[];
 statuses=(st.data||[]).filter(s=>Date.now()-new Date(s.created_at).getTime()<864e5);
 /* Apne 24 ghante purane status server se bhi saaf karo (ghante mein ek dafa koshish) */
 if(Date.now()-statusCleanedAt>36e5){statusCleanedAt=Date.now();
  (async()=>{try{
   const cut=new Date(Date.now()-864e5).toISOString();
   const{data:old}=await sb.from('statuses').select('id,image_url').eq('user_id',me.id).lt('created_at',cut);
   const paths=(old||[]).map(x=>storagePathOf(x.image_url)).filter(Boolean);
   try{const{data:files}=await sb.storage.from('gupshup').list(me.id,{limit:1000});
    const live=new Set(statuses.map(x=>storagePathOf(x.image_url)).filter(Boolean));
    (files||[]).forEach(f=>{const m=f.name.match(/^status-(\d+)-/);
     if(m&&Date.now()-Number(m[1])>864e5&&!live.has(me.id+'/'+f.name))paths.push(me.id+'/'+f.name)});}catch(e){}
   if(paths.length)await sb.storage.from('gupshup').remove([...new Set(paths)]);
   await sb.from('statuses').delete().eq('user_id',me.id).lt('created_at',cut);
  }catch(e){}})();}
 /* Dekhne walon ki list (status_views table SQL ke baad; pehle khamoshi se band) */
 {const myIds=statuses.filter(s=>s.user_id===me.id).map(s=>s.id);
  const allIds=statuses.map(s=>s.id);
  const[vr,lr]=await Promise.all([
   myIds.length?sb.from('status_views').select('*').in('status_id',myIds):Promise.resolve(null),
   likesOk&&allIds.length?sb.from('status_likes').select('*').in('status_id',allIds):Promise.resolve(null)]);
  if(vr){if(vr.error){if(/status_views|does not exist|schema cache/i.test(vr.error.message||''))viewsOk=false}else{statusViews=vr.data||[];viewsOk=true}}
  else statusViews=[];
  if(lr){if(lr.error){if(/status_likes|does not exist|schema cache/i.test(lr.error.message||''))likesOk=false}else{statusLikes=lr.data||[];likesOk=true}}
  else if(likesOk)statusLikes=[];}
 groupMembers={};(gm.data||[]).forEach(m=>{(groupMembers[m.group_id]??=[]).push(m)});
 myGroups=Object.keys(groupMembers).filter(g=>groupMembers[g].some(m=>m.user_id===me.id));
 convs={};(cm.data||[]).forEach(m=>{(convs[m.conversation_id]??=[]).push(m.user_id)});
 const myConvIds=Object.keys(convs).filter(c=>convs[c].includes(me.id));
 lastByConv={};unreadByConv={};lastByGroup={};unreadByGroup={};
 const jobs=[];
 if(myConvIds.length)jobs.push(sb.from('messages').select('*').in('conversation_id',myConvIds).order('created_at',{ascending:false}).limit(600)
  .then(({data})=>{const dm=delMeSet();(data||[]).forEach(m=>{if(dm.has(m.id))return;
   if(new Date(m.created_at).getTime()<=(+localStorage.getItem('gupshup_clear_chat_'+m.conversation_id)||0))return;
   if(!lastByConv[m.conversation_id])lastByConv[m.conversation_id]=m;
   if(m.sender!==me.id&&!m.read_at)unreadByConv[m.conversation_id]=(unreadByConv[m.conversation_id]||0)+1})}));
 if(myConvIds.length)jobs.push(sb.from('messages').select('conversation_id,sender,created_at')
  .in('conversation_id',myConvIds).gte('created_at',new Date(Date.now()-400*864e5).toISOString())
  .order('created_at',{ascending:false}).limit(8000)
  .then(({data,error})=>{if(!error&&data){friendStreaks=computeFriendStreaks(data);
   streakMilestoneCheck();streakReminders()}}).catch(()=>{}));
 if(myGroups.length)jobs.push(sb.from('group_messages').select('*').in('group_id',myGroups).order('created_at',{ascending:false}).limit(400)
  .then(({data})=>{const dm=delMeSet();(data||[]).forEach(m=>{if(dm.has(m.id))return;
   if(new Date(m.created_at).getTime()<=(+localStorage.getItem('gupshup_clear_group_'+m.group_id)||0))return;
   if(!lastByGroup[m.group_id])lastByGroup[m.group_id]=m;
   const seenAt=+localStorage.getItem('gupshup_group_seen_'+m.group_id)||0;
   if(m.sender!==me.id&&new Date(m.created_at).getTime()>seenAt)unreadByGroup[m.group_id]=(unreadByGroup[m.group_id]||0)+1})}));
 await Promise.all(jobs);
 markDelivered();saveAppCache();
}
function friendIds(){return friends.map(f=>f.requester===me.id?f.addressee:f.requester)}
function subscribe(){if(channel)sb.removeChannel(channel);
 clearInterval(heartbeatT);
 /* v107 presence fix: pehle heartbeat sirf 30s timer par tha. App
    background mein jaye (game khul jaye) to Chrome timer sust kar deta
    hai aur kuch dair baad page freeze kar deta hai — heartbeat ruk jata
    tha, 2.5 minute baad dost ko offline dikhta tha, data on honay ke
    bawajood. Ab: (1) Web Lock pakra rehta hai, is se Chrome page ko
    freeze nahi karta, heartbeat + presence + login token taaza rehte
    hain; (2) har mauqay par beat (online/pageshow/focus/resume/freeze);
    (3) online window 6 minute, taake sust timer ke gap mein offline
    na dikhe. App poori band kar di jaye to heartbeat rukega aur last
    seen dikhega — jhoota online nahi. */
 try{if(navigator.locks&&!window._presLock)
  window._presLock=navigator.locks.request('gupshup-presence',{mode:'shared'},
   ()=>new Promise(()=>{})).catch(()=>{})}catch(e){}
 const beat=()=>{if(!me)return;const now=new Date().toISOString();
  if(profiles[me.id])profiles[me.id].last_seen=now;
  sb.from('profiles').update({last_seen:now}).eq('id',me.id).then(()=>{},()=>{});
  if(window._presTrack)window._presTrack()};
 beat();
 heartbeatT=setInterval(beat,25000);
 document.onvisibilitychange=()=>{beat();
  if(document.visibilityState==='visible'){
   markDelivered();syncPush();
   clearTimeout(rtTimer);rtTimer=setTimeout(rtRefresh,400);}};
 window.onpagehide=()=>{beat()};
 window.onpageshow=()=>{beat()};
 window.ononline=()=>{beat()};
 window.onfocus=()=>{beat()};
 document.onfreeze=()=>{beat()};
 document.onresume=()=>{beat()};
 let rtTimer=null,rtBusy=false,rtAgain=false;
 const rtRefresh=async()=>{
  if(document.hidden)return; /* background mein render nahi, wapas aane par hoga */
  if($('#viewer')||call){clearTimeout(rtTimer);rtTimer=setTimeout(rtRefresh,2500);return}
  if(rtBusy){rtAgain=true;return}rtBusy=true;
  try{await loadAll();ensureActChannels();
   if(view&&(view.kind==='chat'||view.kind==='room'||view.kind==='group')){loadMessages();updateChatSub()}
   else if(!view&&tab!=='videos'&&!$('#viewer')&&!$('#modal')&&!$('#scrim')){
    /* likhte hue / search karte hue screen dobara nahi banegi */
    const ae=document.activeElement;
    if(ae&&(ae.tagName==='INPUT'||ae.tagName==='TEXTAREA'))return;
    const mainEl=$('#main'),st=mainEl?mainEl.scrollTop:0;
    render();
    const nm=$('#main');if(nm&&st)nm.scrollTop=st; /* scroll wahin rahe jahan tha */
   }
   else if(view?.kind==='addfriends'&&document.activeElement?.id!=='afQ')addFriendsView();
  }finally{rtBusy=false;if(rtAgain){rtAgain=false;rtTimer=setTimeout(rtRefresh,900)}}};
 const RT_TABLES=['messages','group_messages','room_messages','friendships',
  'profiles','groups','group_members','conversation_members','statuses',
  'status_views','status_likes','blocks','admin_bans','rooms','message_reactions'];
 channel=sb.channel('gupshup-live').on('postgres_changes',{event:'*',schema:'public'},(payload)=>{
  if(payload.table==='videos'&&me){
   if(payload.eventType==='INSERT'&&payload.new&&!blocks.includes(payload.new.user_id)
     &&!feedVideos.some(x=>x.id===payload.new.id)){
    feedVideos.unshift(payload.new);feedFreshAt=Date.now();
    if(tab==='videos'&&!view&&!feedQ&&!document.querySelector('.modal,.cprofile,.upflow,.vsearch')
      &&($('#feedScroll')?.scrollTop||0)<50)renderVideos();}
   else if(payload.eventType==='DELETE'&&payload.old){
    feedVideos=feedVideos.filter(x=>x.id!==payload.old.id);}
   return;}
  /* v57: sirf kaam ki tables. Pehle videos/likes/comments/follows समेत
     HAR table ka har change poora loadAll+render chalata tha — yehi
     "bar bar refresh" ki sab se bari wajah thi. */
  if(payload.eventType==='INSERT'&&['video_likes','video_comments','video_comment_likes','video_shares','video_saves','video_reposts','follows','message_reactions','statuses'].includes(payload.table))
   actRealtime(payload.table,payload.new);
  if(!RT_TABLES.includes(payload.table))return;
  /* tick (delivered/read) update par poori chat dobara nahi — sirf tick badlo */
  if(payload.table==='messages'&&payload.eventType==='UPDATE'&&payload.new){
   const m=payload.new;
   if(lastByConv[m.conversation_id]&&lastByConv[m.conversation_id].id===m.id)
    lastByConv[m.conversation_id]={...lastByConv[m.conversation_id],...m};
   document.querySelectorAll('.bub[data-mid="'+m.id+'"] .ticks').forEach(el=>{
    const tmp=document.createElement('span');tmp.innerHTML=tickHtml(m);
    if(tmp.firstChild)el.replaceWith(tmp.firstChild)});
   /* v107: delivered/read ho gaya = dost ka phone pohanch gaya. Us ka
      last_seen yahin taaza kar do taake chat ke upar offline ki jagah
      Online aa jaye, sirf tick na badle. */
   if(me&&m.sender===me.id&&(m.delivered_at||m.read_at)){
    const other=(convs[m.conversation_id]||[]).find(x=>x!==me.id);
    const at=m.read_at||m.delivered_at;
    if(other&&profiles[other]&&(!profiles[other].last_seen
      ||new Date(at)>new Date(profiles[other].last_seen)))
     profiles[other].last_seen=at;
    updateOnlineDots();if(view?.kind==='chat')updateChatSub();}
   return;}
  if((payload.table==='group_messages'||payload.table==='room_messages')
     &&payload.eventType==='UPDATE')return;
  /* reaction par sirf pill badlo, poori chat nahi */
  if(payload.table==='message_reactions'){
   if(view&&$('#msgs'))loadMessages();return;}
  /* v30 blink fix: sirf last_seen badla ho (heartbeat) to kuch na karo —
     pehle yehi har update par poori screen dobara banata tha (loop). */
  if(payload.table==='profiles'&&payload.eventType==='UPDATE'&&payload.old&&payload.new){
   const changed=Object.keys(payload.new).filter(k=>JSON.stringify(payload.new[k])!==JSON.stringify(payload.old[k]));
   if(changed.length&&changed.every(k=>k==='last_seen'||k==='updated_at')){
    /* v90: screen dobara nahi banegi, lekin online wali batti aur chat
       ke upar wala "Online/last seen" foran taaza ho jayega */
    if(profiles[payload.new.id])profiles[payload.new.id].last_seen=payload.new.last_seen;
    updateOnlineDots();if(view?.kind==='chat')updateChatSub();
    return;}}
  if(['push_subscriptions'].includes(payload.table))return;
  if(payload.table==='status_views'&&payload.new&&me&&payload.eventType==='INSERT'){
   const nv=payload.new,mineV=statuses.find(x=>x.id===nv.status_id&&x.user_id===me.id);
   if(mineV&&nv.viewer_id!==me.id){
    if(!statusViews.some(x=>x.status_id===nv.status_id&&x.viewer_id===nv.viewer_id))
     statusViews.push(nv);
    viewsOk=true;
    const vw2=$('#viewer');
    if(vw2&&vw2.dataset.statusUid===me.id&&vw2.dataset.statusId===nv.status_id){
     const eye2=vw2.querySelector('#vEye');if(eye2)eye2.innerHTML=eyeBtnHtml(nv.status_id);}}}
  if(payload.table==='status_likes'&&payload.new&&me){
   const nw2=payload.new,mineSt=statuses.find(x=>x.id===nw2.status_id&&x.user_id===me.id);
   if(mineSt&&nw2.user_id!==me.id){
    if(payload.eventType==='INSERT'){
     if(!statusLikes.some(x=>x.status_id===nw2.status_id&&x.user_id===nw2.user_id))
      statusLikes.push(nw2);
     refreshLikeBadge();
     const vw=$('#viewer');
     if(vw&&vw.dataset.statusUid===me.id&&vw.dataset.statusId===nw2.status_id){
      /* v41: apna status dekhte hue naya like aaye to dil upar udte hain */
      heartBurst(vw,false);
      const eye=vw.querySelector('#vEye');
      if(eye){const vv=viewsFor(nw2.status_id).length,ll=likesFor(nw2.status_id).length;
       eye.innerHTML=eyeBtnHtml(nw2.status_id);}
     }else if(settings().notifications.likes!==false){
      const nm=profiles[nw2.user_id]?.name||'Kisi';
      toast(' '+nm+' ne tumhara status like kiya');}
     actAdd('statuslike',nw2.user_id,{});
     if(settings().notifications.likes!==false&&navigator.vibrate)navigator.vibrate([60,40,60]);
    }else if(payload.eventType==='DELETE'){
     statusLikes=statusLikes.filter(x=>!(x.status_id===nw2.status_id&&x.user_id===nw2.user_id));
     refreshLikeBadge();
    }}}
  /* v43: friend request aaye to foran toast + badge (rtRefresh badge taaza karega) */
  if(payload.table==='friendships'&&me&&payload.new){
   const fr=payload.new;
   if(payload.eventType==='INSERT'&&fr.status==='pending'&&fr.addressee===me.id){
    const nm=profiles[fr.requester]?.name||'Kisi';
    if(settings().notifications.requests!==false){toast(' '+nm+' ne tumhein friend request bheji hai');
     if(navigator.vibrate)navigator.vibrate([60,40,60]);}
    actAdd('request',fr.requester,{key:'req'+fr.id});
   }else if(payload.eventType==='UPDATE'&&fr.status==='accepted'&&fr.requester===me.id
     &&payload.old&&payload.old.status==='pending'){
    const nm=profiles[fr.addressee]?.name||'Dost';
    if(settings().notifications.requests!==false)
     toast(' '+nm+' ne tumhari friend request accept kar li');
    actAdd('accepted',fr.addressee,{key:'acc'+fr.id});}}
  if(payload.eventType==='INSERT')notifyNew(payload.table,payload.new);
  /* v36: khuli chat mein naya message (khaas voice) FORAN — loadAll ka intezaar nahi */
  const nw=payload.new;
  if(payload.eventType==='INSERT'&&nw&&view&&$('#msgs')&&(
    (payload.table==='messages'&&view.kind==='chat'&&nw.conversation_id===view.id)||
    (payload.table==='group_messages'&&view.kind==='group'&&nw.group_id===view.id)||
    (payload.table==='room_messages'&&view.kind==='room'&&nw.room_id===view.id))){
   const md=msgMedia(nw.body);if(md&&md.kind==='voice')preloadVoice(md.url);
   loadMessages();}
  clearTimeout(rtTimer);rtTimer=setTimeout(rtRefresh,900); /* burst ko ek render mein jama karo */
 }).subscribe();
 subscribeCallChannel();
 const pres=sb.channel('presence',{config:{presence:{key:me.id}}});
 const presSync=()=>{presence=pres.presenceState();if($('#viewer'))return;if(view?.kind==='chat')updateChatSub();else if(!view)updateOnlineDots()};
 pres.on('presence',{event:'sync'},presSync)
  .on('presence',{event:'join'},p=>{presSync();
   try{(p.newPresences||[]).forEach(x=>friendOnlinePing(p.key))}catch(e){}})
  .on('presence',{event:'leave'},presSync)
  .subscribe(async s=>{if(s==='SUBSCRIBED'){await pres.track({at:Date.now()});
   /* v59: presence taaza rakho taake online/offline theek pata chale */
   window._presTrack=()=>{if(me)pres.track({at:Date.now()}).catch(()=>{})};
   clearInterval(window._presBeat);
   window._presBeat=setInterval(()=>{if(me)pres.track({at:Date.now()}).catch(()=>{})},30000);}});
 clearInterval(window._onlineTick);
 window._onlineTick=setInterval(()=>{updateOnlineDots();
  if(view?.kind==='chat')updateChatSub()},30000);
 ensureActChannels();
}
function online(id){if(me&&id===me.id)return true;const p=profiles[id];
 if(p&&!canSee(p,'online'))return false;
 if(presence[id])return true;
 /* v107: 6 minute window — background mein Chrome heartbeat timer sust
    kar deta hai, gap aata hai; dhai minute par dost game khelte hue bhi
    offline dikh jata tha. 6 minute se purana ho to online NAHI, saaf
    last seen (fake online nahi). */
 if(p&&p.last_seen&&Date.now()-new Date(p.last_seen).getTime()<360000)return true;
 /* v107: mera message abhi delivered hua hai = us ka phone data par
    pohanch gaya, app background/band thi tab bhi. Ye asal saboot hai,
    is liye online dikhao chahe last_seen purana reh gaya ho. */
 try{for(const cid in lastByConv){const m=lastByConv[cid];
  if(m&&me&&m.sender===me.id&&m.delivered_at
   &&Date.now()-new Date(m.delivered_at).getTime()<360000
   &&(convs[cid]||[]).includes(id))return true}}catch(e){}
 return false}
function updateOnlineDots(){ /* presence par sirf hari batti badlo, screen dobara nahi */
 document.querySelectorAll('[data-uid]').forEach(el=>{
  const wrap=el.querySelector('.avwrap');if(!wrap)return;
  let dot=wrap.querySelector('.ondot2');
  if(online(el.dataset.uid)){if(!dot){dot=document.createElement('span');dot.className='ondot2';wrap.appendChild(dot)}}
  else if(dot)dot.remove();});
 document.querySelectorAll('[data-oncount]').forEach(el=>{
  const all=Object.values(profiles);
  const mem=el.dataset.oncount==='city'?all.filter(x=>normCity(x.city)===normCity(me.city)):all;
  el.textContent=mem.filter(x=>online(x.id)).length;});
}

/* ---------- v44 typing + voice recording indicator ----------
   Har chat/group/room ka apna broadcast channel (typing:<kind>:<id>).
   Chat list mein bhi dikhe, is liye saari apni chats/groups/rooms ke
   channel join rehte hain. Debounce 1.5s, receiver par 3s mein khud saaf.
   Privacy: online chhupaya ho (koi) to apna typing/record broadcast nahi
   jata; dusre ka bhi tabhi dikhta hai jab uski online privacy ijazat de,
   aur block kiye hue bande ka kabhi nahi. */
let actMap={},actChans={},actTimers={},actOrig={},actSendAt={},actCurrent=null;
const actKey=(k,id)=>k+':'+id;
function actFor(kind,id){return null} /* v81: typing/recording indicator hata diya */
function actHtml(a,withName){return ''} /* v81 indicator hata diya */
function paintActivity(key){
 if(view&&actKey(view.kind,view.id)===key)updateChatSub();
 const a=actMap[key]&&Date.now()<actMap[key].until?actMap[key]:null;
 document.querySelectorAll('[data-actkey]').forEach(el=>{
  if(el.dataset.actkey!==key)return;
  el.innerHTML=a?actHtml(a,key.startsWith('group:')):(actOrig[key]||'');
  el.classList.toggle('actprev',!!a)});}
function onActivity(kind,id,payload){
 if(!payload||!me||payload.from===me.id)return;
 if(blocks.includes(payload.from))return;
 const key=actKey(kind,id);
 if(payload.act==='stop'){
  if(actMap[key]&&actMap[key].from===payload.from){
   delete actMap[key];clearTimeout(actTimers[key]);paintActivity(key)}
  return}
 const p=profiles[payload.from];
 if(p&&!canSee(p,'online'))return; /* usne online chhupaya hai */
 actMap[key]={from:payload.from,
  act:payload.act==='recording'?'recording':'typing',
  name:p?.name?p.name.split(' ')[0]:'Koi',until:Date.now()+3000};
 clearTimeout(actTimers[key]);
 actTimers[key]=setTimeout(()=>{delete actMap[key];paintActivity(key)},3000);
 paintActivity(key);}
function joinAct(kind,id){
 const key=actKey(kind,id);
 if(!sb||!me||actChans[key])return;
 actChans[key]=sb.channel('typing:'+kind+':'+id)
  .on('broadcast',{event:'typing'},({payload})=>onActivity(kind,id,payload))
  .subscribe();}
function ensureActChannels(){return; /* v81 indicator band */
 if(!sb||!me)return;
 Object.keys(convs).forEach(cid=>joinAct('chat',cid));
 myGroups.forEach(gid=>joinAct('group',gid));
 ['pakistan','world','city:'+(me.city||'').toLowerCase()]
  .forEach(rid=>joinAct('room',rid));
 if(view&&['chat','group','room'].includes(view.kind))joinAct(view.kind,view.id);}
function sendActivity(act){return; /* v81 indicator band, voice message waisa hi */
 if(!view||!['chat','group','room'].includes(view.kind)||!me)return;
 if(settings().privacy.online==='koi')return; /* online chhupaya = typing bhi chhupa */
 const key=actKey(view.kind,view.id),now=Date.now();
 if(actCurrent&&actCurrent.key===key&&actCurrent.act===act
    &&now-(actSendAt[key]||0)<1500)return; /* debounce */
 actSendAt[key]=now;actCurrent={key,kind:view.kind,id:view.id,act};
 joinAct(view.kind,view.id);
 actChans[key]?.send({type:'broadcast',event:'typing',
  payload:{from:me.id,act}});}
function stopActivity(){
 if(!actCurrent)return;
 const c=actCurrent;actCurrent=null;delete actSendAt[c.key];
 actChans[c.key]?.send({type:'broadcast',event:'typing',
  payload:{from:me.id,act:'stop'}});}

function totalUnread(){let t=0;for(const cid in unreadByConv){
  const other=(convs[cid]||[]).find(x=>x!==me?.id);
  if(other&&isSecretKey('chat:'+other))continue;
  t+=unreadByConv[cid]||0}
 for(const gid in unreadByGroup){if(isSecretKey('group:'+gid))continue;t+=unreadByGroup[gid]||0}
 return t}

/* ---------- shell ---------- */
function shell(inner,fab='',opts={}){
 const tabs=[['chats','chat','Chats',totalUnread()+requests.length],['status','status','Status',unseenLikes().length],['videos','video','Videos',typeof actUnread==='function'?actUnread():0],['rooms','rooms','Rooms',mentionBadgeTotal()],['settings','gear','Settings',0]];
 app.innerHTML=`<div class="whead"><svg class="logo2" viewBox="0 0 68 50" aria-hidden="true"><defs><linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5cff7a"/><stop offset="1" stop-color="#00b33c"/></linearGradient><linearGradient id="lg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#37c8ff"/><stop offset="1" stop-color="#0066e0"/></linearGradient></defs><path d="M46 4c10 0 18 6.6 18 15S56 34 46 34c-2.4 0-4.7-.4-6.8-1.2L32 37l1.6-6.6C29.4 27.4 28 23.4 28 19 28 10.6 36 4 46 4z" fill="url(#lg2)"/><circle cx="41" cy="19" r="2.6" fill="#dff4ff"/><circle cx="50" cy="19" r="2.6" fill="#dff4ff"/><path d="M24 6c12.2 0 22 8 22 18S36.2 42 24 42c-3 0-5.8-.5-8.4-1.5L6 46l2-8.4C4.4 34.2 2 29.4 2 24 2 14 11.8 6 24 6z" fill="url(#lg1)"/><circle cx="15" cy="24" r="3" fill="#eaffef"/><circle cx="24" cy="24" r="3" fill="#eaffef"/><circle cx="33" cy="24" r="3" fill="#eaffef"/></svg>
 <div class="titlewrap"><div class="title">Gup<span>Shup</span></div><div class="tagline">Chat • Share • Connect <span class="heart"></span></div></div>
 ${opts.gear?`<button class="iconbtn headgear" id="headGear" aria-label="Settings">${ic('gear',30)}</button>`:`${opts.noAdd?'':`<button class="iconbtn" id="headAdd" aria-label="Dost add karo">${ic('adduser',26)}${requests.length?`<span class="badge reqbadge">${requests.length}</span>`:''}</button>`}
 <button class="iconbtn" id="headToday" aria-label="Today" style="font-size:21px">✨</button>
 <button class="iconbtn" id="headBell" aria-label="Activity">${ic('bell',25)}<span class="badge" data-actbadge style="display:none"></span></button>
 <button class="iconbtn" id="headSearch" aria-label="Search">${ic('search',25)}</button>
 <button class="iconbtn" id="headMenu" aria-label="Menu">${ic('dots',25)}</button>`}</div>
 <div class="main" id="main">${inner}</div>${fab}
 <nav class="nav nav5">${tabs.map(([k,i,l,b])=>`<button data-tab="${k}" class="${tab===k?'on':''}" aria-label="${l}"><span class="nic">${ic(i,23)}${k==='status'?`<span class="badge likebadge" style="display:${b?'inline-grid':'none'}">${b?'❤️'+b:''}</span>`:b?`<span class="badge">${b}</span>`:''}</span>${l}</button>`).join('')}</nav>`;
 document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;view=null;searchQ='';render()});
 const ha=$('#headAdd');if(ha)ha.onclick=()=>{addQ='';addFriendsView()};
 const hb=$('#headBell');if(hb)hb.onclick=()=>renderActivity();paintActBadges();
 const hs=$('#headSearch');if(hs)hs.onclick=()=>openVideoSearch('');
 const ht=$('#headToday');if(ht)ht.onclick=()=>settingsPage('today');
 const hm=$('#headMenu');if(hm)hm.onclick=e=>{e.stopPropagation();mainMenu()};
 const hg=$('#headGear');if(hg)hg.onclick=()=>{tab='settings';view=null;render()};
}
function dropdown(items){
 closeMenu();
 const sc=document.createElement('div');sc.className='scrim';sc.id='scrim';sc.style.background='transparent';
 sc.innerHTML=`<div class="menu wamenu">${items.map(it=>it[0]==='div'?'<div class="menudiv"></div>':
  `<button data-m="${it[0]}"${it[0]==='delchat'||it[0]==='adminclear'?' style="color:#d32f2f"':''}><span>${it[1]}</span>${it[2]?'<span class="menuchev">▸</span>':''}</button>`).join('')}</div>`;
 document.body.append(sc);sc.onclick=closeMenu;
 sc.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const k=b.dataset.m;closeMenu();menuAction(k)});
}
function closeMenu(){$('#scrim')?.remove()}
function mainMenu(){
 dropdown([['newgroup','New group'],['community','New community'],
  ['broadcast','Broadcast lists'],['linked','Linked devices'],
  ['starred','Starred'],['readall','Read all'],['events','Events'],
  ['settings','Settings']]);
}
function chatHeadMenu(v){
 const more=()=>{
  const items=[];
  if(v.kind==='chat')items.push(['report','Report'],['block',blocks.includes(v.other)?'Unblock':'Block']);
  items.push(['clear','Clear chat'],['export','Export chat'],['addtolist','Add to list'],['div']);
  const key=v.kind==='chat'?'chat:'+v.other:'group:'+v.id;
  if(v.kind!=='room')items.push(isSecretKey(key)?['unhidechat','Unhide chat']:['hidechat','Hide chat']);
  if(v.kind==='chat'&&friendIds().includes(v.other))items.push(['unfriend','Unfriend']);
  if(v.kind==='group'&&(iAmAdmin()||groups.find(g=>g.id===v.id)?.owner===me.id))
   items.push(['groupedit','Edit group'],['adminclear','Delete all messages']);
  if(v.kind==='room'&&iAmAdmin())items.push(['roomedit','Edit room'],['adminclear','Delete all messages']);
  if(v.kind!=='room')items.push(['delchat','Delete chat']);
  dropdown(items);
 };
 const muted=chatPrefs().muted.includes(viewChatKey());
 dropdown([['newgroup','New group'],['div'],
  [v.kind==='chat'?'contact':v.kind==='group'?'groupinfo':'roominfo',
   v.kind==='chat'?'View contact':v.kind==='group'?'Group info':'Room info'],
  ['chatsearch','Search'],['medialinks','Media, links and docs'],
  ['mutenotif',muted?'Unmute notifications':'Mute notifications'],
  ['disappear','Disappearing messages'],['wallpaper','Chat theme'],['div'],
  ['more','More',1]]);
 window._chatMore=more;
}
function menuAction(k){
 if(k==='addfriends'){addQ='';return addFriendsView()}
 if(k==='fall'||k==='funread'||k==='fgroups'){chatFilter=k==='fall'?'all':k==='funread'?'unread':'groups';tab='chats';view=null;return render()}
 if(k==='newgroup')return newGroupView();
 if(k==='community')return newCommunityView();
 if(k==='broadcast')return broadcastView();
 if(k==='linked')return linkedDevicesView();
 if(k==='starred')return starredView();
 if(k==='readall')return readAllChats();
 if(k==='events')return eventsView();
 if(k==='more')return window._chatMore&&window._chatMore();
 if(k==='chatsearch')return chatSearchBar();
 if(k==='medialinks')return mediaLinksDocsView();
 if(k==='mutenotif')return toggleMuteChat();
 if(k==='disappear')return disappearingSheet();
 if(k==='export')return exportThisChat();
 if(k==='addtolist')return addToListSheet();
 if(k==='requests')return requestsSheet();
 if(k==='newchat')return newChatView();
 if(k==='settings'){tab='settings';view=null;return render()}
 if(k==='wallpaper')return wallpaperSheet('chat');
 if(k==='contact')return userSheet(view.other);
 if(k==='groupinfo')return groupInfoView();
 if(k==='block')return blockUser(view.other);
 if(k==='unfriend')return unfriendUser(view.other);
 if(k==='report')return reportUser(view.other);
 if(k==='hidechat'){const kk=view.kind==='group'?'group:'+view.id:'chat:'+view.other;
  return hideChatKeys([kk])}
 if(k==='unhidechat'){const kk=view.kind==='group'?'group:'+view.id:'chat:'+view.other;
  unhideChatKey(kk);toast('Chat wapas aa gayi');return}
 if(k==='clear')return clearChatConfirm();
 if(k==='delchat')return deleteCurrentChat();
 if(k==='roominfo')return roomInfoView();
 if(k==='roomedit')return roomEditSheet();
 if(k==='groupedit')return groupEditSheet();
 if(k==='adminclear')return adminClearChat();
 if(k==='mute'){const s=JSON.parse(JSON.stringify(settings()));s.roomsMuted??={};
  const key=view.id==='pakistan'?'pakistan':view.id==='world'?'world':'city';s.roomsMuted[key]=!s.roomsMuted[key];
  saveSettings(s);return toast(s.roomsMuted[key]?'Room mute ho gaya':'Room unmute ho gaya')}
}

/* ===== v110 WhatsApp menus + TikTok settings (asal kaam wale) ===== */
const lsU=k=>'gupshup_'+k+'_'+(me?.id||'');
const lsGet=(k,d)=>{try{return JSON.parse(localStorage.getItem(lsU(k))||'null')??d}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(lsU(k),JSON.stringify(v))}catch(e){}};
const viewChatKey=()=>!view?'':view.kind==='chat'?'chat:'+view.other:view.kind==='group'?'group:'+view.id:'room:'+view.id;
function pageShell(title,inner,back){
 view={kind:'page110',title};
 app.innerHTML=`<div class="chathead"><button class="iconbtn" id="pgBack">${ic('back',23)}</button>
 <div class="grow" style="padding-left:4px"><div class="nm">${esc(title)}</div></div></div>
 <div class="main">${inner}</div>`;
 $('#pgBack').onclick=back||(()=>{view=null;tab='chats';render()});
}
async function ensureConv(otherId){
 let cid=Object.keys(convs).find(c=>convs[c].includes(me.id)&&convs[c].includes(otherId));
 if(cid)return cid;
 cid=crypto.randomUUID();
 const{error}=await sb.from('conversations').insert({id:cid});
 if(error)return null;
 const{error:e2}=await sb.from('conversation_members')
  .insert([{conversation_id:cid,user_id:me.id},{conversation_id:cid,user_id:otherId}]);
 if(e2)return null;
 convs[cid]=[me.id,otherId];return cid;
}
function pickFriendsSheet(title,initial,onSave,saveLabel){
 const sel=new Set(initial||[]);
 const ids=friendIds().filter(id=>!blocks.includes(id));
 sheet(`<h3>${esc(title)}</h3>
  <div style="max-height:52vh;overflow:auto">${ids.length?ids.map(id=>{const p=profiles[id];if(!p)return '';
   return `<button class="setrow" data-pf="${id}">${av(p,'sm')}<span class="grow"><div class="t">${esc(p.name)}</div>
   <div class="d">@${esc(p.username)}</div></span><span class="check ${sel.has(id)?'on':''}"></span></button>`}).join('')
   :'<p class="small muted" style="text-align:center;padding:16px">No friends yet</p>'}</div>
  <button class="btn" id="pfSave" style="margin-top:12px">${esc(saveLabel||'Save')}</button>`,()=>{
  const draw=()=>{document.querySelectorAll('[data-pf]').forEach(b=>{
    b.querySelector('.check').classList.toggle('on',sel.has(b.dataset.pf))});
   $('#pfSave').textContent=(saveLabel||'Save')+' ('+sel.size+')'};
  document.querySelectorAll('[data-pf]').forEach(b=>b.onclick=()=>{
   sel.has(b.dataset.pf)?sel.delete(b.dataset.pf):sel.add(b.dataset.pf);draw()});
  draw();
  $('#pfSave').onclick=()=>{closeSheet();onSave([...sel])};
 });
}
/* ---- New community: asal community group (announcement + members) ---- */
function newCommunityView(){
 const mine=groups.filter(g=>myGroups.includes(g.id)&&String(g.description||'').startsWith('Community'));
 pageShell('New community',`
  <div style="padding:16px 20px">
   <div class="field"><label>Community name</label><input id="cmName" placeholder="Hangu Cricket Community"></div>
   <div class="field"><label>Description</label><input id="cmDesc" placeholder="What is this community about?"></div>
   <button class="btn" id="cmGo">Create community</button>
   <p class="small muted" style="line-height:1.6">Members chat together in one place. Add friends after creating, or pick them now.</p>
  </div>
  ${mine.length?`<div class="secttl">Your communities</div>`+mine.map(g=>
   `<button class="row" data-cmopen="${g.id}">${gav(g)}<div class="grow"><div class="name">${esc(g.name)}</div>
    <div class="preview">${esc(descClean(g.description).replace(/^Community ·? ?/,''))}</div></div></button>`).join(''):''}`);
 document.querySelectorAll('[data-cmopen]').forEach(b=>b.onclick=()=>{
  const g=groups.find(x=>x.id===b.dataset.cmopen);
  view={kind:'group',id:g.id,title:g.name};renderView()});
 $('#cmGo').onclick=()=>{
  const name=$('#cmName').value.trim();
  if(!name)return toast('Community name likho');
  const desc=$('#cmDesc').value.trim();
  pickFriendsSheet('Add members',[],async sel=>{
   const{data,error}=await sb.from('groups').insert({name,
    description:'Community'+(desc?' · '+desc:''),icon:'👥',color:'#00a884',owner:me.id}).select().single();
   if(error)return toast(error.message);
   const selOk=sel.filter(id=>privOf(profiles[id]).groups!=='koi');
   const{error:memErr}=await sb.from('group_members')
    .insert([me.id,...selOk].map(user_id=>({group_id:data.id,user_id})));
   await loadAll();view={kind:'group',id:data.id,title:name};renderView();
   toast(memErr?'Community ban gayi lekin members add nahi hue':'Community created')},'Create');
 };
}
/* ---- Broadcast lists ---- */
function broadcastView(){
 const lists=lsGet('broadcast',[]);
 pageShell('Broadcast lists',`
  <button class="row" id="bcNew"><div class="av grp" style="background:var(--grn);color:#fff">${ic('plus',24)}</div>
   <div class="grow"><div class="name">New list</div><div class="preview">One message goes to everyone on the list, in separate chats</div></div></button>
  ${lists.map((l,i)=>`<div class="row"><div class="av grp">${ic('rooms',24)}</div>
   <div class="grow"><div class="name">${esc(l.name)}</div>
   <div class="preview">${l.members.length} recipients</div></div>
   <button class="btn sm" data-bcsend="${i}">Send</button>
   <button class="iconbtn" data-bcedit="${i}" aria-label="Edit list">${ic('pencil',20)}</button>
   <button class="iconbtn" data-bcdel="${i}" aria-label="Delete list">${ic('trash',20)}</button></div>`).join('')
  ||'<div class="empty">No broadcast lists yet</div>'}`);
 $('#bcNew').onclick=()=>sheet(`<h3>New list</h3>
  <div class="field"><label>List name</label><input id="bcName" placeholder="Family"></div>
  <button class="btn" id="bcNext">Next</button>`,()=>{
  $('#bcNext').onclick=()=>{const name=$('#bcName').value.trim()||'Broadcast list';
   closeSheet();pickFriendsSheet('Add recipients',[],sel=>{
    if(!sel.length)return toast('Kam se kam ek dost chuno');
    const all=lsGet('broadcast',[]);all.push({name,members:sel});
    lsSet('broadcast',all);broadcastView()},'Create list')}});
 document.querySelectorAll('[data-bcdel]').forEach(b=>b.onclick=()=>{
  const all=lsGet('broadcast',[]);all.splice(+b.dataset.bcdel,1);
  lsSet('broadcast',all);broadcastView()});
 document.querySelectorAll('[data-bcedit]').forEach(b=>b.onclick=()=>{
  const all=lsGet('broadcast',[]),l=all[+b.dataset.bcedit];
  pickFriendsSheet('Edit recipients',l.members,sel=>{
   l.members=sel;lsSet('broadcast',all);broadcastView()},'Save')});
 document.querySelectorAll('[data-bcsend]').forEach(b=>b.onclick=()=>{
  const l=lsGet('broadcast',[])[+b.dataset.bcsend];
  sheet(`<h3>${esc(l.name)}</h3>
   <p class="small muted">${l.members.length} recipients — har ek ko alag chat mein jayega</p>
   <div class="field"><label>Message</label><textarea id="bcMsg" rows="4" placeholder="Message likho..."></textarea></div>
   <button class="btn" id="bcGo">Send to all</button>`,()=>{
   $('#bcGo').onclick=async()=>{
    const text=$('#bcMsg').value.trim();if(!text)return toast('Message likho');
    const go=$('#bcGo');go.disabled=true;go.textContent='Sending...';
    let ok=0;
    for(const id of l.members){
     const cid=await ensureConv(id);if(!cid)continue;
     const{error}=await sb.from('messages').insert({conversation_id:cid,sender:me.id,body:text});
     if(!error)ok++;
    }
    closeSheet();toast('Broadcast sent to '+ok+' of '+l.members.length);
    await loadAll();broadcastView();
   }});
 });
}
/* ---- Linked devices: asal session, doosri devices logout ---- */
/* v114 Linked devices: har device apna record profile settings mein rakhta hai.
   Doosri device yahan se logout karo to woh device agli baar khulte hi
   khud sign out ho jata hai. QR se link server function maangta hai
   (Supabase login blocked) — woh fake nahi lagaya. */
function thisDeviceId(){let id=localStorage.getItem('gupshup_device_id');
 if(!id){id='d'+Date.now().toString(36)+Math.random().toString(36).slice(2,9);
  try{localStorage.setItem('gupshup_device_id',id)}catch(e){}}return id}
function deviceName(){const ua=navigator.userAgent;
 const os=/Android/i.test(ua)?'Android phone':/iPhone/i.test(ua)?'iPhone':/iPad/i.test(ua)?'iPad':
  /Windows/i.test(ua)?'Windows computer':/Macintosh/i.test(ua)?'Mac computer':'Computer';
 const installed=window.matchMedia&&matchMedia('(display-mode: standalone)').matches;
 return os+(installed?' · installed app':' · browser')}
async function registerDevice(){
 if(!me)return;
 const id=thisDeviceId();
 const list=((me.settings&&me.settings.devices)||[]).filter(d=>d&&d.id);
 const mine=list.find(d=>d.id===id);
 if(mine&&mine.revoked){ /* is device ko doosri jagah se logout kiya gaya tha */
  try{await sb.auth.signOut()}catch(e){}
  me=null;user=null;view=null;tab='chats';welcome();
  toast('This device was logged out from Linked devices');return}
 const now=Date.now();
 if(mine&&now-(mine.lastSeen||0)<10*60*1000)return;
 const next=list.filter(d=>d.id!==id&&!d.revoked).slice(-9);
 next.push({id,name:deviceName(),lastSeen:now,addedAt:mine?.addedAt||now});
 me.settings={...(me.settings||{}),devices:next};
 try{await sb.from('profiles').update({settings:me.settings}).eq('id',me.id)}catch(e){}
}
async function linkedDevicesView(){
 pageShell('Linked devices','<div class="card" id="ldBox">Checking your devices...</div>',()=>{view=null;tab='settings';render()});
 let sess=null;try{sess=(await sb.auth.getSession()).data.session}catch(e){}
 const box=$('#ldBox');if(!box)return;
 const myId=thisDeviceId();
 const list=(((me.settings&&me.settings.devices)||[]).filter(d=>d&&d.id&&!d.revoked))
  .sort((a,b)=>(b.lastSeen||0)-(a.lastSeen||0));
 const rows=list.length?list.map(d=>`<div class="setrow" style="cursor:default">
   <span class="grow"><div class="t">${esc(d.name||'Device')}${d.id===myId?' · This device':''}</div>
   <div class="d">Last active ${agoRoman(d.lastSeen||Date.now())}</div></span>
   ${d.id===myId?'':`<button class="btn sm danger" data-ldout="${esc(d.id)}">Log out</button>`}</div>`).join('')
  :`<div class="setrow" style="cursor:default"><span class="grow"><div class="t">${esc(deviceName())} · This device</div>
   <div class="d">Signed in as @${esc(me.username)}</div></span></div>`;
 box.outerHTML=`<p class="small muted" style="padding:4px 20px 10px;line-height:1.6">
   Use GupShup on another phone or computer with the same account — chats stay in sync on every device.
   Sign in there with your email or Google, and that device appears here. Log out any device you do not recognise.</p>
  <div class="ttcard" style="margin:0 14px">${rows}</div>
  <div style="padding:16px 20px">
   <button class="btn ghost" id="ldOut">Log out all other devices</button>
   <p class="small muted" style="line-height:1.6;margin-top:12px">A logged-out device signs itself out the next time GupShup opens there. This device stays signed in.</p>
  </div>`;
 document.querySelectorAll('[data-ldout]').forEach(b=>b.onclick=async()=>{
  const id=b.dataset.ldout;
  const next=((me.settings&&me.settings.devices)||[]).map(d=>d.id===id?{...d,revoked:true}:d);
  me.settings={...(me.settings||{}),devices:next};
  const{error}=await sb.from('profiles').update({settings:me.settings}).eq('id',me.id);
  toast(error?'Could not log out that device':'Device logged out');
  if(!error)linkedDevicesView()});
 const lo=$('#ldOut');if(lo)lo.onclick=async()=>{
  lo.disabled=true;lo.textContent='Logging out...';
  const{error}=await sb.auth.signOut({scope:'others'});
  if(!error){
   const next=((me.settings&&me.settings.devices)||[]).map(d=>d.id===myId?d:{...d,revoked:true});
   me.settings={...(me.settings||{}),devices:next};
   try{await sb.from('profiles').update({settings:me.settings}).eq('id',me.id)}catch(e){}}
  lo.disabled=false;lo.textContent='Log out all other devices';
  toast(error?'It did not work, try again':'All other devices logged out');
  if(!error)linkedDevicesView()};
}
/* ---- Starred messages ---- */
const starredList=()=>lsGet('starred',[]);
function isStarred(mid){return starredList().some(x=>x.mid===mid)}
function toggleStarSelected(){
 const list=selMsgs();if(!list.length)return;
 let all=starredList();let added=0;
 for(const m of list){
  if(all.some(x=>x.mid===m.id))all=all.filter(x=>x.mid!==m.id);
  else{all.unshift({mid:m.id,scope:msgSel.scope,kind:view.kind,vid:view.id,
   other:view.other||'',title:view.title||'',sender:m.sender,
   name:m.sender===me.id?'You':(profiles[m.sender]?.name||'User'),
   text:msgPlainText(m.body).slice(0,300),at:m.created_at});added++}
 }
 lsSet('starred',all.slice(0,500));exitMsgSelect();
 toast(added?'Starred':'Star removed');
}
function starredView(){
 const all=starredList();
 pageShell('Starred',all.length?all.map((x,i)=>`
  <div class="row"><div class="grow"><div class="name">${esc(x.name)} <span class="small muted">· ${esc(x.title)}</span></div>
  <div class="preview" style="white-space:normal">${esc(x.text)}</div>
  <div class="small muted">${listTime(x.at)} ${time(x.at)}</div></div>
  <button class="btn sm" data-staropen="${i}">Open</button>
  <button class="iconbtn" data-stardel="${i}" aria-label="Remove star">${ic('trash',20)}</button></div>`).join('')
  :'<div class="empty">No starred messages yet.<br>Message ko daba kar rakho, phir star dabao.</div>');
 document.querySelectorAll('[data-stardel]').forEach(b=>b.onclick=()=>{
  const a=starredList();a.splice(+b.dataset.stardel,1);lsSet('starred',a);starredView()});
 document.querySelectorAll('[data-staropen]').forEach(b=>b.onclick=async()=>{
  const x=starredList()[+b.dataset.staropen];if(!x)return;
  if(x.kind==='chat')await openChat(x.other);
  else{view={kind:x.kind,id:x.vid,title:x.title};renderView()}
  setTimeout(()=>scrollToMsg(x.mid),700)});
}
/* ---- Read all ---- */
async function readAllChats(){
 try{
  const cids=Object.keys(convs).filter(c=>convs[c].includes(me.id));
  if(cids.length&&settings().privacy.readReceipts!==false){
   const{error}=await sb.from('messages')
    .update({read_at:new Date().toISOString()})
    .in('conversation_id',cids).neq('sender',me.id).is('read_at',null);
   if(error)throw error}
 }catch(e){toast('Read all nahi hua, internet check karo');return}
 for(const g of groups.filter(g=>myGroups.includes(g.id)))
  localStorage.setItem('gupshup_group_seen_'+g.id,Date.now());
 unreadByConv={};unreadByGroup={};
 toast('All chats marked as read');
 if(!view&&tab==='chats')renderChats();else render();
}
/* ---- Events (asal bante hain, dost ko bheje ja sakte hain) ---- */
function eventsView(){
 const evs=lsGet('events',[]).sort((a,b)=>new Date(a.at)-new Date(b.at));
 pageShell('Events',`
  <div style="padding:16px 20px">
   <div class="field"><label>Event name</label><input id="evName" placeholder="Cricket match"></div>
   <div class="field"><label>Date and time</label><input id="evAt" type="datetime-local"></div>
   <div class="field"><label>Details</label><input id="evDesc" placeholder="Jagah, waqt, sab kuch"></div>
   <button class="btn" id="evGo">Create event</button>
  </div>
  ${evs.map((e,i)=>`<div class="row"><div class="av grp">${ic('bell',24)}</div>
   <div class="grow"><div class="name">${esc(e.name)}</div>
   <div class="preview">${esc(new Date(e.at).toLocaleString())}${e.desc?' · '+esc(e.desc):''}</div></div>
   <button class="btn sm" data-evshare="${i}">Share</button>
   <button class="iconbtn" data-evdel="${i}" aria-label="Delete event">${ic('trash',20)}</button></div>`).join('')
  ||'<div class="empty">No events yet</div>'}`);
 $('#evGo').onclick=()=>{
  const name=$('#evName').value.trim(),at=$('#evAt').value;
  if(!name||!at)return toast('Event ka naam aur waqt likho');
  const all=lsGet('events',[]);
  all.push({name,at:new Date(at).toISOString(),desc:$('#evDesc').value.trim()});
  lsSet('events',all);toast('Event created');eventsView()};
 document.querySelectorAll('[data-evdel]').forEach(b=>b.onclick=()=>{
  const all=lsGet('events',[]).sort((a,b2)=>new Date(a.at)-new Date(b2.at));
  all.splice(+b.dataset.evdel,1);lsSet('events',all);eventsView()});
 document.querySelectorAll('[data-evshare]').forEach(b=>b.onclick=()=>{
  const e=lsGet('events',[]).sort((a,b2)=>new Date(a.at)-new Date(b2.at))[+b.dataset.evshare];
  pickFriendsSheet('Share event with',[],async sel=>{
   const text='📅 Event: '+e.name+'\n🕐 '+new Date(e.at).toLocaleString()+(e.desc?'\n'+e.desc:'');
   let ok=0;
   for(const id of sel){const cid=await ensureConv(id);if(!cid)continue;
    const{error}=await sb.from('messages').insert({conversation_id:cid,sender:me.id,body:text});
    if(!error)ok++}
   toast(ok?'Event sent to '+ok:'Event nahi gaya');await loadAll()},'Send')});
}
/* ---- Chat ke andar Search ---- */
function chatSearchBar(){
 document.getElementById('chatSearchBar')?.remove();
 const bar=document.createElement('div');bar.id='chatSearchBar';bar.className='chatsearchbar';
 bar.innerHTML=`<button class="iconbtn" id="csBack">${ic('back',22)}</button>
  <input id="csIn" placeholder="Search in conversation">
  <span id="csCount" class="small muted"></span>
  <button class="iconbtn" id="csUp" aria-label="Previous">${ic('back',20)}</button>
  <button class="iconbtn" id="csDown" aria-label="Next">${ic('back',20)}</button>`;
 document.body.append(bar);
 bar.querySelector('#csUp').style.transform='rotate(90deg)';
 bar.querySelector('#csDown').style.transform='rotate(-90deg)';
 let hits=[],pos=0;
 const run=()=>{
  const q=bar.querySelector('#csIn').value.trim().toLowerCase();
  hits=q?[...lastMsgsData.values()]
   .filter(m=>msgPlainText(m.body).toLowerCase().includes(q)).map(m=>m.id):[];
  pos=hits.length-1;
  bar.querySelector('#csCount').textContent=q?(hits.length?(pos+1)+' / '+hits.length:'0'):'';
  if(hits.length)scrollToMsg(hits[pos]);
 };
 bar.querySelector('#csIn').oninput=run;
 bar.querySelector('#csUp').onclick=()=>{if(!hits.length)return;
  pos=(pos-1+hits.length)%hits.length;
  bar.querySelector('#csCount').textContent=(pos+1)+' / '+hits.length;
  scrollToMsg(hits[pos])};
 bar.querySelector('#csDown').onclick=()=>{if(!hits.length)return;
  pos=(pos+1)%hits.length;
  bar.querySelector('#csCount').textContent=(pos+1)+' / '+hits.length;
  scrollToMsg(hits[pos])};
 bar.querySelector('#csBack').onclick=()=>bar.remove();
 setTimeout(()=>bar.querySelector('#csIn').focus(),60);
}
/* ---- Media, links and docs ---- */
async function mediaLinksDocsView(){
 const v=view;if(!v)return;
 const table=v.kind==='chat'?'messages':v.kind==='room'?'room_messages':'group_messages';
 const col=v.kind==='chat'?'conversation_id':v.kind==='room'?'room_id':'group_id';
 pageShell('Media and links','<div class="card">Loading...</div>',
  ()=>{view=v;renderView()});
 const{data}=await sb.from(table).select('*').eq(col,v.id)
  .order('created_at',{ascending:false}).limit(300);
 const dmS=delMeSet();const clrAt=+localStorage.getItem('gupshup_clear_'+v.kind+'_'+v.id)||0;
 const msgs=(data||[]).filter(m=>!blocks.includes(m.sender)&&!dmS.has(m.id)&&new Date(m.created_at).getTime()>clrAt);
 const media=msgs.map(m=>({m,md:msgMedia(parseReply(m.body)?.rest||m.body)}))
  .filter(x=>x.md&&x.md.kind!=='sticker');
 const links=[];
 for(const m of msgs){const t=msgPlainText(m.body);
  const found=t.match(URL_RE)||[];
  found.forEach(u=>links.push({u,m}))}
 const el=document.querySelector('.main');if(!el)return;
 el.innerHTML=`<div class="antabs" style="padding:10px 16px 0">
   <button class="on" data-mld="media">Media</button>
   <button data-mld="links">Links</button></div>
  <div id="mldBody"></div>`;
 const draw=tab2=>{
  const body=$('#mldBody');
  if(tab2==='media')body.innerHTML=media.length?`<div class="mldgrid">${media.map(({m,md})=>{
    if(md.kind==='photo')return `<a href="${esc(md.url)}" target="_blank" rel="noopener"><img src="${esc(md.url)}" loading="lazy" alt=""></a>`;
    if(md.kind==='video')return `<a href="${esc(md.url)}" target="_blank" rel="noopener" class="mldvid"><video src="${esc(md.url)}#t=0.1" muted preload="metadata"></video><span>▶</span></a>`;
    return `<div class="mldvoice"><audio controls preload="none" src="${esc(md.url)}"></audio>
     <small>${esc(profiles[m.sender]?.name||'')} · ${listTime(m.created_at)}</small></div>`;
   }).join('')}</div>`:'<div class="empty">No media in this chat yet</div>';
  else if(tab2==='links')body.innerHTML=links.length?links.map(({u,m})=>
   `<a class="row" href="${esc(/^https?:/i.test(u)?u:'https://'+u)}" target="_blank" rel="noopener">
    <div class="grow"><div class="name" style="color:#53bdeb">${esc(u)}</div>
    <div class="preview">${esc(profiles[m.sender]?.name||'')} · ${listTime(m.created_at)} ${time(m.created_at)}</div></div></a>`).join('')
   :'<div class="empty">No links in this chat yet</div>';
 };
 document.querySelectorAll('[data-mld]').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('[data-mld]').forEach(x=>x.classList.toggle('on',x===b));
  draw(b.dataset.mld)});
 draw('media');
}
/* ---- Mute notifications (asal: notification band) ---- */
async function toggleMuteChat(){
 const k=viewChatKey();if(!k)return;
 const c=chatPrefs();const on=!c.muted.includes(k);
 c.muted=on?[...c.muted,k]:c.muted.filter(x=>x!==k);
 saveChatPrefs(c);
 try{swKvSet('mutedKeys',c.muted)}catch(e){}
 if(view.kind==='group')try{await sb.from('group_members')
  .update({muted:on}).eq('group_id',view.id).eq('user_id',me.id)}catch(e){}
 toast(on?'Notifications muted':'Notifications unmuted');
}
/* ---- Disappearing messages ---- */
const disappearMap=()=>lsGet('disappear',{});
function disappearingSheet(){
 const k=viewChatKey();const cur=disappearMap()[k]?.sec||0;
 const opts=[[0,'Off'],[86400,'24 hours'],[604800,'7 days'],[7776000,'90 days']];
 sheet(`<h3>Disappearing messages</h3>
  <p class="small muted" style="line-height:1.6">Timer on karo to is chat ke naye message waqt poora honay par khud delete ho jayenge. Tumhare bheje message server se delete honge, doosray ke message tumhari screen se hat jayenge.</p>
  ${opts.map(([v,l])=>`<button class="setrow" data-dis="${v}"><span class="grow"><div class="t">${l}</div></span>
   <span class="radio ${cur===v?'on':''}"></span></button>`).join('')}`,()=>{
  document.querySelectorAll('[data-dis]').forEach(b=>b.onclick=()=>{
   const map=disappearMap();const val=+b.dataset.dis;
   if(val)map[k]={sec:val,since:Date.now()};else delete map[k];
   lsSet('disappear',map);closeSheet();
   toast(val?'Disappearing messages on':'Disappearing messages off');
   loadMessages()});
 });
}
async function applyDisappearing(v,msgs){
 let cfg=disappearMap()[v.kind==='chat'?'chat:'+v.other:v.kind==='group'?'group:'+v.id:'room:'+v.id];
 if(!cfg&&settings().privacy.defaultDisappear>0&&(v.kind==='chat'||v.kind==='group')){
  const map=disappearMap(),kk=v.kind==='chat'?'chat:'+v.other:'group:'+v.id;
  cfg={sec:settings().privacy.defaultDisappear,since:Date.now()};map[kk]=cfg;lsSet('disappear',map)}
 if(!cfg)return msgs;
 const cut=Date.now()-cfg.sec*1000;
 const old=msgs.filter(m=>!m.pending&&+new Date(m.created_at)>cfg.since&&+new Date(m.created_at)<cut);
 if(old.length){
  const mine=old.filter(m=>m.sender===me.id);
  if(mine.length){
   const table=v.kind==='chat'?'messages':v.kind==='room'?'room_messages':'group_messages';
   try{await sb.from(table).delete().in('id',mine.map(m=>m.id)).eq('sender',me.id);
    await removeMsgMedia(mine)}catch(e){}
  }
  addDelMe(old.map(m=>m.id));
  const ids=new Set(old.map(m=>m.id));
  return msgs.filter(m=>!ids.has(m.id));
 }
 return msgs;
}
/* ---- Export chat ---- */
async function exportThisChat(){
 const v=view;if(!v)return;
 const table=v.kind==='chat'?'messages':v.kind==='room'?'room_messages':'group_messages';
 const col=v.kind==='chat'?'conversation_id':v.kind==='room'?'room_id':'group_id';
 toast('Chat export ho rahi hai...');
 const{data,error}=await sb.from(table).select('*').eq(col,v.id)
  .order('created_at',{ascending:false}).limit(2000);
 if(error)return toast('Export nahi hua, dobara try karo');
 const dmE=delMeSet();const clrE=+localStorage.getItem('gupshup_clear_'+v.kind+'_'+v.id)||0;
 const rows=(data||[]).filter(m=>!dmE.has(m.id)&&new Date(m.created_at).getTime()>clrE).reverse();
 const lines=['GupShup chat with '+(v.title||'Chat'),'Exported '+new Date().toLocaleString(),''];
 for(const m of rows){
  const name=m.sender===me.id?'You':(profiles[m.sender]?.name||'User');
  lines.push('['+new Date(m.created_at).toLocaleString()+'] '+name+': '+msgPlainText(m.body));
 }
 const blob=new Blob([lines.join('\n')],{type:'text/plain'});
 const a=document.createElement('a');
 a.href=URL.createObjectURL(blob);
 a.download='GupShup-'+String(v.title||'chat').replace(/[^\w-]+/g,'-')+'.txt';
 document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(a.href),4000);
 toast('Chat exported');
}
/* ---- Add to list + Chats filter ---- */
const chatLists=()=>lsGet('chatlists',{});
function addToListSheet(){
 const k=viewChatKey();const lists=chatLists();
 const names=Object.keys(lists);
 sheet(`<h3>Add to list</h3>
  ${names.map(n=>`<button class="setrow" data-list="${esc(n)}"><span class="grow"><div class="t">${esc(n)}</div>
   <div class="d">${lists[n].length} chats</div></span>
   <span class="check ${lists[n].includes(k)?'on':''}"></span></button>`).join('')}
  <div class="field" style="margin-top:12px"><label>New list</label>
  <input id="newListName" placeholder="Family, Work, Dost..."></div>
  <button class="btn" id="newListGo">Create list</button>`,()=>{
  document.querySelectorAll('[data-list]').forEach(b=>b.onclick=()=>{
   const all=chatLists();const n=b.dataset.list;
   all[n]=all[n].includes(k)?all[n].filter(x=>x!==k):[...all[n],k];
   lsSet('chatlists',all);closeSheet();
   toast(all[n].includes(k)?'Added to '+n:'Removed from '+n)});
  $('#newListGo').onclick=()=>{
   const n=$('#newListName').value.trim();if(!n)return toast('List ka naam likho');
   const all=chatLists();all[n]=all[n]||[];
   if(!all[n].includes(k))all[n].push(k);
   lsSet('chatlists',all);closeSheet();toast('Added to '+n)};
 });
}
/* ---- TikTok settings helpers ---- */
const PRIVLBL2={sab:'Everyone',dost:'Friends',koi:'Only me'};
function choiceSheet(title,opts,cur,onPick){
 sheet(`<h3>${esc(title)}</h3>${opts.map(([v,l])=>
  `<button class="setrow" data-ch="${esc(v)}"><span class="grow"><div class="t">${esc(l)}</div></span>
  <span class="radio ${cur===v?'on':''}"></span></button>`).join('')}`,()=>{
  document.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{
   closeSheet();onPick(b.dataset.ch)})});
}
async function setPriv(key,val){
 const cur=settings();cur.privacy[key]=val;
 await saveSettings(cur);renderSettings();
}
async function setChatPref(key,val){
 const cur=settings();cur.chats[key]=val;
 await saveSettings(cur);applyLook();renderSettings();
}
function closeFriendsView(){
 const cur=settings().privacy.closeFriends||[];
 pickFriendsSheet('Close Friends',cur,async sel=>{
  const s=settings();s.privacy.closeFriends=sel;
  await saveSettings(s);toast('Close Friends saved ('+sel.length+')');
  renderSettings()},'Save');
}
function offlineVideosView(){
 const list=lsGet('offline',[]);
 pageShell('Offline videos',list.length?list.map((x,i)=>`
  <div class="row"><div class="grow"><div class="name">${esc(x.caption||'Video')}</div>
  <div class="preview">@${esc(x.username||'')} · ${esc(x.size||'')}</div></div>
  <button class="btn sm" data-offplay="${i}">Play</button>
  <button class="btn sm" data-offsave="${i}">Gallery mein save karo</button>
  <button class="iconbtn" data-offdel="${i}" aria-label="Delete offline video">${ic('trash',20)}</button></div>`).join('')
  :'<div class="empty">No offline videos yet.<br>Video par Share dabao, phir Download video chuno.</div>',
  ()=>{view=null;tab='settings';render()});
 document.querySelectorAll('[data-offplay]').forEach(b=>b.onclick=async()=>{
  const x=lsGet('offline',[])[+b.dataset.offplay];if(!x)return;
  try{
   const cache=await caches.open('gupshup-offline');
   const res=await cache.match(x.url);
   if(!res)return toast('Video phone mein nahi mili, dobara download karo');
   const blob=await res.blob();const url=URL.createObjectURL(blob);
   sheet(`<div class="vidplayer"><video src="${url}" controls playsinline autoplay
    style="width:100%;max-height:70vh;border-radius:14px;background:#000"></video></div>`);
  }catch(e){toast('Video nahi chali')}});
 document.querySelectorAll('[data-offsave]').forEach(b=>b.onclick=async()=>{
  const x=lsGet('offline',[])[+b.dataset.offsave];if(!x)return;
  if(saveVideoNative(x.url,'GupShup-'+(x.username||'video').replace(/[^\w.-]+/g,'_')+'.'+videoExt(x.url)))return;
  try{
   const cache=await caches.open('gupshup-offline');
   const res=await cache.match(x.url);
   if(!res)return toast('Video phone mein nahi mili, dobara download karo');
   const blob=await res.blob();
   const ext=(x.url.split('?')[0].match(/\.(mp4|webm|mov|mkv)$/i)||[])[1]||'mp4';
   saveBlobToPhone(blob,'gupshup-'+(x.username||'video').replace(/[^\w.-]+/g,'_')+'.'+ext.toLowerCase());
   toast('Download ho gaya, phone mein save hai');
  }catch(e){toast('Download nahi hua, dobara try karo')}});
 document.querySelectorAll('[data-offdel]').forEach(b=>b.onclick=async()=>{
  const all=lsGet('offline',[]);const x=all[+b.dataset.offdel];
  try{const cache=await caches.open('gupshup-offline');await cache.delete(x.url)}catch(e){}
  all.splice(+b.dataset.offdel,1);lsSet('offline',all);offlineVideosView()});
}
/* v119: download asal bytes ke saath shade mein dikhta hai (percent + MB,
   Cancel bhi wahin), phir video phone mein file save hoti hai aur
   Offline videos cache mein bhi rehti hai. */
function saveBlobToPhone(blob,name){
 const u=URL.createObjectURL(blob);
 const a=document.createElement('a');a.href=u;a.download=name;
 document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(u),60000);
}
function videoExt(url){return ((url.split('?')[0].match(/\.(mp4|webm|mov|m4v)$/i)||[])[1]||'mp4').toLowerCase()}
function videoMime(ext){return {mp4:'video/mp4',m4v:'video/mp4',webm:'video/webm',mov:'video/quicktime'}[ext]||'video/mp4'}
function videoFileName(v,url){
 const who=(profiles[v.user_id]?.username||'video').replace(/[^\w.-]+/g,'_');
 const d=new Date(),p=n=>String(n).padStart(2,'0');
 const stamp=d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'-'+p(d.getHours())+p(d.getMinutes())+p(d.getSeconds());
 return 'GupShup-'+who+'-'+stamp+'.'+videoExt(url);
}
/* v121 gallery save: website/PWA seedha gallery (Movies/DCIM) mein nahi
   daal sakti, woh sirf Downloads mein .mp4 file deti hai (gallery aksar
   wahan se bhi dikha deti hai). Android app ke andar asal rasta hai:
   native hissa video ko Movies/GupShup mein save karta hai, wahan se
   gallery lazmi dikhati hai. App pehchan: TWA ka referrer ya WebView
   bridge. Purani APK ho to intent nahi khulega, phir aam download chalega. */
function inAndroidApp(){
 try{if((document.referrer||'').startsWith('android-app://pk.gupshup.app'))localStorage.setItem('gupshup_android_app','1')}catch(e){}
 return !!window.GupShupNative||(()=>{try{return localStorage.getItem('gupshup_android_app')==='1'}catch(e){return false}})();
}
inAndroidApp();
/* v123: download peeche chale, banda video dekhta rahe — neeche chhota
   pill progress dikhata hai, koi screen nahi badalti. */
let dlPillTimer=null;
function dlPill(pct,done){
 let el=document.getElementById('dlPill');
 clearTimeout(dlPillTimer);
 if(done){if(el){el.querySelector('.dlptx').textContent=done;
   el.querySelector('.dlpbar i').style.width='100%';
   dlPillTimer=setTimeout(()=>{const e=document.getElementById('dlPill');if(e)e.remove()},2000)}return}
 if(!el){el=document.createElement('div');el.id='dlPill';
  el.innerHTML='<span class="dlptx"></span><span class="dlpbar"><i></i></span>';
  document.body.append(el)}
 el.querySelector('.dlptx').textContent='Downloading… '+(pct==null?'':pct+'%');
 el.querySelector('.dlpbar i').style.width=(pct||0)+'%';
 /* v128 watchdog: pill kabhi atke nahi. 100% par 3s mein khud gayab,
    beech mein ruke to 25s mein gayab (download peeche chalta rahe). */
 dlPillTimer=setTimeout(()=>{const e=document.getElementById('dlPill');if(e)e.remove()},
  pct!=null&&pct>=100?3000:25000);
}
function saveVideoNative(url,name,onFail){
 if(window.GupShupNative&&window.GupShupNative.saveVideo){
  try{window.GupShupNative.saveVideo(url,name);dlPill(null);setTimeout(()=>dlPill(null,'Saving to gallery — check notification'),5000);return true}catch(e){}}
 if(inAndroidApp()){
  dlPill(null);
  let took=false;
  const onVis=()=>{if(document.hidden)took=true};
  document.addEventListener('visibilitychange',onVis);
  location.href='intent://save-video?url='+encodeURIComponent(url)+'&name='+encodeURIComponent(name)
   +'#Intent;scheme=gupshup;package=pk.gupshup.app;end';
  setTimeout(()=>{document.removeEventListener('visibilitychange',onVis);
   if(!took&&onFail){dlPill(null,'');const el=document.getElementById('dlPill');if(el)el.remove();onFail()}
   else setTimeout(()=>dlPill(null,'Saving to gallery — check notification'),5000)},1800);
  return true;
 }
 return false;
}
async function downloadVideoOffline(v){
 const url=(v.video_url||'').split('#')[0];if(!url)return;
 if(saveVideoNative(url,videoFileName(v,url),()=>downloadVideoWeb(v,url)))return;
 return downloadVideoWeb(v,url);
}
async function downloadVideoWeb(v,url){
 const label='Video download ho rahi hai',id='vdl-'+v.id,ac=new AbortController();
 shadeProg(id,label,0,{loaded:0,total:0,cancel:()=>ac.abort()});dlPill(0);
 try{
  const res=await fetch(url,{signal:ac.signal});
  if(!res.ok||!res.body)throw new Error('bad');
  const total=parseInt(res.headers.get('content-length')||'0',10);
  const reader=res.body.getReader(),chunks=[];let got=0;
  for(;;){const{done,value}=await reader.read();if(done)break;
   chunks.push(value);got+=value.length;
   const pct=total?Math.round(got/total*100):null;
   shadeProg(id,label,pct,{loaded:got,total,cancel:()=>ac.abort()});dlPill(pct)}
  const blob=new Blob(chunks,{type:videoMime(videoExt(url))});
  /* v128: bytes aa gaye = download poora. Pill foran khatam karo,
     cache mein rakhna peeche — pehle cache.put atke to pill 100%
     par atka rehta tha (Ali screenshot). */
  shadeDone(id);dlPill(100,'Downloaded');
  saveBlobToPhone(blob,videoFileName(v,url));
  toast('Download ho gaya, phone mein save hai');
  try{
   const cache=await Promise.race([caches.open('gupshup-offline'),
    new Promise((_,rj)=>setTimeout(()=>rj(new Error('cache slow')),4000))]);
   await Promise.race([cache.put(url,new Response(blob,{headers:{'Content-Type':blob.type||'video/mp4'}})),
    new Promise((_,rj)=>setTimeout(()=>rj(new Error('cache slow')),8000))]);
   const all=lsGet('offline',[]).filter(x=>x.url!==url);
   all.unshift({url,caption:v.caption||'Video',
    username:profiles[v.user_id]?.username||'',
    size:(blob.size/1048576).toFixed(1)+' MB',at:Date.now()});
   lsSet('offline',all.slice(0,50));
  }catch(e){}
 }catch(e){shadeDone(id);dlPill(null,'Download failed');
  if(e&&e.name==='AbortError')return;
  toast('Download nahi hua, dobara try karo')}
}
function canCommentOn(v){
 if(!v||v.user_id===me.id)return true;
 const mode=privOf(profiles[v.user_id]).comments||'sab';
 if(mode==='koi')return false;
 if(mode==='dost')return relState(v.user_id)==='friend';
 return true;
}

/* v59: Chat delete / saaf — header menu aur long-press dono jagah saaf nazar aaye.
   Delete = chat meri list se gayab + mere bheje message delete (media file bhi).
   Saaf (clear) = sirf meri screen se purane message chhup jayen, chat list mein rahe. */
function clearChatConfirm(){
 if(!view)return;
 confirmSheet(' Chat saaf karo?','Is chat ke purane message sirf tumhari screen se saaf ho jayenge. Dusre bande ke paas woh rahenge, aur chat tumhari list mein rahegi.','Haan, saaf karo',async()=>{
  localStorage.setItem('gupshup_clear_'+view.kind+'_'+view.id,Date.now());
  if(view.kind==='chat'){delete lastByConv[view.id];unreadByConv[view.id]=0}
  if(view.kind==='group'){delete lastByGroup[view.id];unreadByGroup[view.id]=0}
  loadMessages();toast('Chat saaf ho gayi ')});
}
async function deleteChatItem(i,after){
 const name=i.type==='chat'?(i.p?.name||profiles[i.id]?.name||'Dost'):(i.g?.name||'Group');
 confirmSheet(' Chat delete karo?',`"${esc(name)}" wali chat tumhari list se delete ho jayegi. Tumhare bheje hue message bhi delete ho jayenge.`,'Haan, delete karo',async()=>{
  const k=itemKey(i),c2=chatPrefs();c2.deleted[k]=Date.now();
  c2.pinned=c2.pinned.filter(x=>x!==k);
  c2.hidden=c2.hidden.filter(x=>x!==k);c2.locked=c2.locked.filter(x=>x!==k);if(c2.secret)delete c2.secret[k];
  saveChatPrefs(c2);
  try{
   if(i.type==='chat'&&i.cid){const{data:dm}=await sb.from('messages').select('body').eq('conversation_id',i.cid).eq('sender',me.id);
    await sb.from('messages').delete().eq('conversation_id',i.cid).eq('sender',me.id);await removeMsgMedia(dm)}
   if(i.type==='group'){const{data:dm}=await sb.from('group_messages').select('body').eq('group_id',i.id).eq('sender',me.id);
    await sb.from('group_messages').delete().eq('group_id',i.id).eq('sender',me.id);await removeMsgMedia(dm)}
  }catch(e){}
  await loadAll();
  if(after)after();else renderChats();
  toast('Chat delete ho gayi ')});
}
function deleteCurrentChat(){
 if(!view||(view.kind!=='chat'&&view.kind!=='group'))return;
 const i=view.kind==='chat'
  ?{type:'chat',id:view.other,cid:view.id,p:profiles[view.other]}
  :{type:'group',id:view.id,g:groups.find(g=>g.id===view.id)||{name:view.title}};
 deleteChatItem(i,()=>{stopActivity();view=null;tab='chats';render()});
}
function render(){syncWpScreen();closeMenu();if(tab!=='videos'||view)document.querySelectorAll('.vslide video').forEach(x=>x.pause());if(view)return renderView();
 if(tab==='chats')return renderChats();if(tab==='videos')return renderVideos();if(tab==='status')return renderStatus();
 if(tab==='rooms')return renderRooms();return renderSettings()}


/* ---------- chat chhupao — phone keyboard ka emoji hi chaabi hai ----------
   Chat chhupte hi list/search/notification kahin nahi dikhti, koi lock
   wala nishan ya folder nahi. Search mein bilkul wohi emoji likho to
   chat wapas aa jati hai. Emoji sirf is phone par save hota hai. */
let legacyAskShown=false;
const cpKey=()=>'gupshup_chatprefs_'+(me?.id||'');
function chatPrefs(){try{return{pinned:[],muted:[],hidden:[],locked:[],secret:{},secretEmoji:'',deleted:{},...JSON.parse(localStorage.getItem(cpKey())||'{}')}}catch(e){return{pinned:[],muted:[],hidden:[],locked:[],secret:{},secretEmoji:'',deleted:{}}}}
function saveChatPrefs(c){localStorage.setItem(cpKey(),JSON.stringify(c));syncSecretKeys(c);
 try{swKvSet('mutedKeys',c.muted||[])}catch(e){}}
const itemKey=i=>i.type==='chat'?'chat:'+i.id:'group:'+i.id;
const normEmoji=e=>String(e||'').trim().replace(/\uFE0F/g,'');
function secretEmojiOf(k){const c=chatPrefs();return (c.secret&&c.secret[k])||''}
function isSecretKey(k){const c=chatPrefs();
 return !!((c.secret&&c.secret[k])||c.hidden.includes(k)||c.locked.includes(k))}
/* Band app par push aaye to service worker ko bhi pata ho ke ye chat
   chhupayi hai, taake notification mein naam/message na dikhe.
   Sirf chat ki pehchan (id) phone ke andar rehti hai, server par nahi. */
function syncSecretKeys(c){
 try{const cc=c||chatPrefs();
  const keys=[...Object.keys(cc.secret||{}),...(cc.hidden||[]),...(cc.locked||[])];
  swKvSet('secretKeys',[...new Set(keys)])}catch(e){}}
/* v93: koi apni emoji grid nahi — banda apne phone ke keyboard se
   emoji type karta hai, bilkul asal app ki tarah. Ek hi khufiya emoji
   sab chhupayi chats ke liye; pehli dafa set ho, phir seedha chhup jaye. */
function globalSecretEmoji(c){const cc=c||chatPrefs();
 return normEmoji(cc.secretEmoji||Object.values(cc.secret||{})[0]||'')}
function cleanEmoji(raw){let e=normEmoji(raw);
 try{const seg=[...new Intl.Segmenter().segment(e)];if(seg.length)e=normEmoji(seg[0].segment)}catch(err){}
 return e&&/\p{Extended_Pictographic}/u.test(e)?e:''}
function applyHideEmoji(keys,e){
 const c=chatPrefs();c.secret=c.secret||{};c.secretEmoji=e;
 keys.forEach(k=>{c.secret[k]=e;
  c.hidden=c.hidden.filter(x=>x!==k);c.locked=c.locked.filter(x=>x!==k)});
 saveChatPrefs(c)}
/* v95: WhatsApp wala tareeqa — koi sheet/popup nahi. Khufiya emoji
   Settings -> Privacy -> Chhupayi chats walay saaf page se set hota hai,
   aur chhupayi chats bhi wahin se khulti hain. */
let pendingHideKeys=null,hiddenUnlocked=false;
function hideChatKeys(keys){
 const e=globalSecretEmoji();
 if(e){applyHideEmoji(keys,e);searchQ='';tab='chats';view=null;renderChats();
  toast('Chat chhup gayi');return}
 /* emoji set nahi — Settings walay page par le jao, wahan set hote hi
    ye chat chhup jayegi. Beech mein koi sheet nahi. */
 pendingHideKeys=keys;tab='settings';settingsPage('hidechats');
 toast('Pehle apna khufiya emoji set karo')}
function setSecretEmoji(em){
 const c=chatPrefs();c.secret=c.secret||{};
 Object.keys(c.secret).forEach(k=>c.secret[k]=em);
 [...(c.hidden||[]),...(c.locked||[])].forEach(k=>{c.secret[k]=em});
 c.hidden=[];c.locked=[];c.secretEmoji=em;saveChatPrefs(c)}
function unhideChatKey(k){
 const c=chatPrefs();if(c.secret)delete c.secret[k];
 c.hidden=c.hidden.filter(x=>x!==k);c.locked=c.locked.filter(x=>x!==k);
 saveChatPrefs(c)}
/* Purani PIN-lock / hidden chats: emoji set ho to khamoshi se naye
   system mein aa jayen; na ho to Settings walay page se set hoga.
   Koi popup nahi, koi chat phansi nahi. */
function maybeMigrateLegacy(cp){
 const legacy=[...new Set([...(cp.hidden||[]),...(cp.locked||[])])]
  .filter(k=>!(cp.secret&&cp.secret[k]));
 if(!legacy.length)return;
 const e=globalSecretEmoji(cp);
 if(e){applyHideEmoji(legacy,e);if(tab==='chats'&&!view)renderChats()}}
function chatMenu(i){
 const c=chatPrefs(),k=itemKey(i);
 const name=i.type==='chat'?i.p.name:i.g.name;
 const has=(arr)=>c[arr].includes(k);
 const tog=(arr)=>{c[arr]=has(arr)?c[arr].filter(x=>x!==k):[...c[arr],k];saveChatPrefs(c);closeSheet();renderChats()};
 const secret=isSecretKey(k);
 sheet(`<h3>${esc(name)}</h3>
 ${[...(secret?[['unhide',' Chat wapas lao']]:[]),
    ['pin',has('pinned')?' Pin hatao':' Pin karo (upar rakho)'],
    ['mute',has('muted')?' Mute hatao':' Mute karo'],
    ...(secret?[]:[['hide',' Chat chhupao']]),
    ['del',' Chat delete karo'],
    ...(i.type==='chat'?[['block',' Block karo']]:[])]
   .map(([a,l])=>`<button class="setrow" data-cm="${a}"><span class="grow"><div class="t"${a==='del'?' style="color:#ff8fa0"':''}>${l}</div></span></button>`).join('')}`,()=>{
  document.querySelectorAll('[data-cm]').forEach(b=>b.onclick=async()=>{
   const act=b.dataset.cm;
   if(act==='pin')return tog('pinned');
   if(act==='mute'){tog('muted');toast(has('muted')?'Chat mute ho gayi ':'Mute hat gaya');return}
   if(act==='hide'){closeSheet();hideChatKeys([k]);return}
   if(act==='unhide'){unhideChatKey(k);closeSheet();toast('Chat wapas aa gayi');
    if(view&&view.kind==='settings'&&view.page==='hidechats'){settingsPage('hidechats');if(hiddenUnlocked)renderHiddenList()}
    else{searchQ='';renderChats()}return}
   if(act==='block'){closeSheet();blockUser(i.id);return}
   if(act==='del'){closeSheet();deleteChatItem(i);}
  });});
}

/* ---------- chats tab ---------- */
function previewText(m,mine){
 if(!m)return '';
 return esc(mediaLabel(m.body));
}
function renderChats(){
 const ids=friendIds().filter(id=>!blocks.includes(id));
 let items=[];
 for(const id of ids){const p=profiles[id];if(!p)continue;
  const cid=Object.keys(convs).find(c=>convs[c].includes(me.id)&&convs[c].includes(id));
  const last=cid?lastByConv[cid]:null;
  items.push({type:'chat',id,p,cid,last,unread:cid?(unreadByConv[cid]||0):0,ts:last?+new Date(last.created_at):0})}
 for(const g of groups.filter(g=>myGroups.includes(g.id))){
  const last=lastByGroup[g.id];
  items.push({type:'group',id:g.id,g,last,unread:unreadByGroup[g.id]||0,ts:last?+new Date(last.created_at):+new Date(g.created_at)})}
 const cp=chatPrefs();
 const secretQ=normEmoji(searchQ);
 items=items.filter(i=>{const k=itemKey(i);
  if(cp.deleted[k]&&i.ts<=cp.deleted[k])return false;
  /* v92: chhupayi chat sirf tab dikhe jab search mein bilkul wohi
     emoji likha ho. Naam likhne se kabhi nahi aayegi. */
  if(cp.secret&&cp.secret[k])return !!secretQ&&secretQ===normEmoji(cp.secret[k]);
  if(cp.locked.includes(k)||cp.hidden.includes(k))return false;
  return true});
 items.sort((a,b)=>(cp.pinned.includes(itemKey(b))?1:0)-(cp.pinned.includes(itemKey(a))?1:0)||b.ts-a.ts);
 const isRevealed=i=>!!(cp.secret&&cp.secret[itemKey(i)]);
 if(chatFilter==='unread')items=items.filter(i=>i.unread>0||isRevealed(i));
 if(chatFilter==='groups')items=items.filter(i=>i.type==='group'||isRevealed(i));
 if(chatFilter.startsWith('list:')){const ln=chatFilter.slice(5);
  const members=(chatLists()[ln]||[]);
  items=items.filter(i=>members.includes(itemKey(i))||isRevealed(i))}
 if(searchQ){const q=searchQ.toLowerCase();
  items=items.filter(i=>isRevealed(i)||(i.type==='chat'?(i.p.name+' '+i.p.username):i.g.name).toLowerCase().includes(q))}
 ensureActChannels();
 const rowHtml=i=>{
  if(i.type==='chat'){const p=i.p;
   const ak=i.cid?actKey('chat',i.cid):'',aa=i.cid?actFor('chat',i.cid):null;
   if(ak)actOrig[ak]=i.last?previewText(i.last,i.last.sender===me.id):'@'+esc(p.username);
   return `<button class="row" data-chat="${i.id}" data-uid="${i.id}"><span class="avwrap">${av(p,'ring')}${online(i.id)?'<span class="ondot2"></span>':''}</span><div class="grow">
    <div class="name">${esc(p.name)}${streakPill(i.id,true)}${cp.pinned.includes(itemKey(i))?' ':''}${cp.muted.includes(itemKey(i))?' ':''}</div>
    <div class="preview${aa?' actprev':''}"${ak?` data-actkey="${ak}"`:''}>${aa?actHtml(aa,false):actOrig[ak]||'@'+esc(p.username)}</div></div>
    <div class="rowmeta">${i.last?`<span class="rtime ${i.unread?'unread':''}">${listTime(i.last.created_at)}</span>`:''}
    <span class="metarow">${i.last&&i.last.sender===me.id?`${tickHtml(i.last)}`:''}${i.unread?`<span class="badge blue">${i.unread}</span>`:''}</span></div></button>`}
  const g=i.g,last=i.last;
  const ak=actKey('group',g.id),aa=actFor('group',g.id);
  actOrig[ak]=last?previewText(last,last.sender===me.id):esc(descClean(g.description)||'Group');
  return `<button class="row" data-group="${g.id}"><span class="avwrap">${gav(g,'ring')}</span><div class="grow">
   <div class="name">${esc(g.name)}${cp.pinned.includes(itemKey(i))?' ':''}${cp.muted.includes(itemKey(i))?' ':''}</div>
   <div class="preview${aa?' actprev':''}" data-actkey="${ak}">${aa?actHtml(aa,true):actOrig[ak]}</div></div>
   <div class="rowmeta">${last?`<span class="rtime">${listTime(last.created_at)}</span>
   <span class="metarow">${last.sender===me.id?`${tickHtml(last)}`:''}</span>`:''}</div></button>`};
 const seenSt=seenSet(),mineSt=myStatuses(),stripEntries=statusGroups()
  .sort((a,b)=>((a[1].every(s=>seenSt.has(s.id))?1:0)-(b[1].every(s=>seenSt.has(s.id))?1:0)));
 const strip=`<div class="statusstrip">
  <button class="stitem" id="stripMine"><span class="stwrap">${mineSt.length?segRing(me,mineSt,seenSt,true)
    :`<span class="segring plain">${av(me)}</span>`}<span class="plus blue">+</span></span><span class="nm">My Status</span></button>
  ${stripEntries.map(([uid,l])=>{const pp=profiles[uid];if(!pp)return '';
   return `<button class="stitem" data-strip="${uid}" data-uid="${uid}"><span class="stwrap">${segRing(pp,l,seenSt)}${online(uid)?'<span class="ondot2"></span>':''}</span><span class="nm">${esc(pp.name.split(' ')[0])}</span></button>`}).join('')}
 </div>`;
 shell(pushBannerHtml()+strip+(searchQ?'':gs2TodayCardHtml())+`<div class="searchrow"><div class="searchbar">${ic('search',20)}<input id="chatSearch" placeholder="Search chats..." value="${esc(searchQ)}"></div>
 <button class="filterbtn ${chatFilter!=='all'?'on':''}" id="filterBtn" aria-label="Filter">${ic('sliders',22)}</button></div>
 ${Object.keys(chatLists()).length?`<div class="listchips">
  <button class="fchip ${chatFilter==='all'?'on':''}" data-listchip="all">All</button>
  ${Object.keys(chatLists()).map(n=>`<button class="fchip ${chatFilter==='list:'+n?'on':''}" data-listchip="${esc(n)}">${esc(n)}</button>`).join('')}
 </div>`:''}
 ${requests.length?`<button class="row" id="reqRow"><div class="av grp" style="color:#7ee8c7">${ic('adduser',24)}</div>
  <div class="grow"><div class="name">Friend requests</div><div class="preview">${requests.length} ${LANG==='ur'?'nayi request aayi hai':(requests.length===1?'new request':'new requests')}</div></div>
  <span class="badge">${requests.length}</span></button><div class="divider"></div>`:''}
 ${items.length?items.map(rowHtml).join(''):(searchQ||chatFilter!=='all'
  ?'<div class="empty"><div class="big"></div>Kuch nahi mila.</div>'
  :'<div style="text-align:center;color:#7d93b2;font-size:13px;padding:14px 20px">Abhi koi chat nahi hai.</div>')}
 `,
 `<button class="fab round" id="fabNew" aria-label="New chat">${ic('composechat',30)}</button>`);
 document.querySelectorAll('[data-chat]').forEach(b=>b.onclick=()=>openChat(b.dataset.chat));
 document.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{const g=groups.find(x=>x.id===b.dataset.group);
  view={kind:'group',id:g.id,title:g.name};renderView()});
 maybeMigrateLegacy(cp);
 /* Long-press (daba kar rakho) = chat menu */
 document.querySelectorAll('[data-chat],[data-group]').forEach(b=>{
  const key=b.dataset.chat?'chat:'+b.dataset.chat:'group:'+b.dataset.group;
  const item=items.find(i=>itemKey(i)===key);if(!item)return;
  let t=null,long=false;
  b.addEventListener('pointerdown',()=>{long=false;t=setTimeout(()=>{long=true;if(navigator.vibrate)navigator.vibrate(40);chatMenu(item)},500)});
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>clearTimeout(t)));
  b.addEventListener('contextmenu',e=>{e.preventDefault();chatMenu(item)});
  b.addEventListener('click',e=>{if(long){e.stopImmediatePropagation();e.preventDefault();long=false}},true);
 });
 document.querySelectorAll('[data-listchip]').forEach(b=>b.onclick=()=>{
  chatFilter=b.dataset.listchip==='all'?'all':'list:'+b.dataset.listchip;renderChats()});
 const fb=$('#filterBtn');if(fb)fb.onclick=e=>{e.stopPropagation();
  dropdown([['fall','Sab chats'],['funread','Unread'],['fgroups','Groups']])};
 const cf=$('#clearFilter');if(cf)cf.onclick=()=>{chatFilter='all';renderChats()};
 const si=$('#chatSearch');
 si.oninput=()=>{searchQ=si.value;clearTimeout(window._chatSearchT);
  window._chatSearchT=setTimeout(()=>{if(tab!=='chats'||view)return;renderChats();
   const n=$('#chatSearch');if(n){n.focus();n.setSelectionRange(n.value.length,n.value.length)}},160)};
 const rr=$('#reqRow');if(rr)rr.onclick=requestsSheet;
 $('#fabNew').onclick=newChatView;
 const sm=$('#stripMine');if(sm)sm.onclick=()=>mineSt.length?openStatus(me.id):addStatusSheet();
 document.querySelectorAll('[data-strip]').forEach(b=>b.onclick=()=>openStatus(b.dataset.strip));
 bindPushBanner();
 const tc=$('#gs2TodayCard');if(tc)tc.onclick=()=>settingsPage('today');
}
/* ---------- add friends (Snapchat style) ---------- */
function relState(id){
 const f=allFriendships.find(x=>(x.requester===me.id&&x.addressee===id)||(x.requester===id&&x.addressee===me.id));
 if(!f)return 'none';
 if(f.status==='accepted')return 'friend';
 if(f.status==='pending')return f.requester===me.id?'sent':'incoming';
 return 'none';
}
function addFriendsView(){
 view={kind:'addfriends'};
 const q=addQ.trim().toLowerCase().replace(/^@/,'');
 let users=Object.values(profiles).filter(p=>p.id!==me.id&&!blocks.includes(p.id));
 if(q)users=users.filter(p=>(p.name+' '+p.username+' '+(p.city||'')).toLowerCase().includes(q));
 const rank=p=>({incoming:0,friend:1,sent:2,none:3}[relState(p.id)]);
 users.sort((a,b)=>rank(a)-rank(b)||a.name.localeCompare(b.name));
 const incoming=users.filter(p=>relState(p.id)==='incoming');
 const rest=users.filter(p=>relState(p.id)!=='incoming');
 const btnFor=p=>{
  const st=relState(p.id);
  if(st==='friend')return `<button class="addbtn friend" data-afchat="${p.id}"> Dost Hai</button>`;
  if(st==='sent')return `<button class="addbtn sent" data-afcancel="${p.id}">Request Bheji </button>`;
  if(st==='incoming')return `<span class="afpair"><button class="addbtn" data-afacc="${p.id}">Accept</button><button class="addbtn rej" data-afrej="${p.id}">Reject</button></span>`;
  const priv=p.settings?.privacy?.requests||'sab';
  if(priv==='koi')return `<button class="addbtn off" disabled>Request Band Hai</button>`;
  if(priv==='dost')return `<button class="addbtn off" disabled>Sirf Doston Ke Liye</button>`;
  return `<button class="addbtn" data-afreq="${p.id}"> Request Bhejo</button>`};
 const rowFor=p=>`<div class="row afrow"><button class="afmain" data-afuser="${p.id}"><span class="avwrap">${av(p,'ring')}${online(p.id)?'<span class="ondot2"></span>':''}</span>
  <span class="grow"><span class="name" style="display:block">${esc(p.name)}</span>
  <span class="preview" style="display:block">@${esc(p.username)} ·  ${esc(p.city||'Pakistan')}${online(p.id)?' · <span class="green">online</span>':''}</span></span></button>
  ${btnFor(p)}</div>`;
 app.innerHTML=`<div class="chathead afhead"><button class="iconbtn" id="backBtn">${ic('back',23)}</button>
 <div class="grow" style="padding-left:4px"><div class="nm">Dost Add Karo</div>
 <div class="sub">ID se dhoondho, request bhejo, dost banao</div></div>
 <span class="afheadic">${ic('adduser',24)}</span></div>
 <div class="main">
 <div class="searchrow"><div class="searchbar">${ic('search',20)}<input id="afQ" placeholder="Naam ya username (ID) likho..." value="${esc(addQ)}" autocapitalize="none"></div></div>
 ${incoming.length?`<div class="secttl"> Requests aayi hain (${incoming.length})</div>${incoming.map(rowFor).join('')}`:''}
 <div class="secttl">${q?' Search results':' Sab Log — GupShup par'}</div>
 ${rest.length?rest.map(rowFor).join(''):''}
 ${!users.length?`<div class="hero"><div class="art"></div><h2>${q?'Koi nahi mila':'Abhi koi user nahi'}</h2>
  <p>${q?'Username theek se likho, maslan ali786pk. Naam se bhi dhoondh sakte ho.':'Jaise hi log GupShup par account banayenge, woh yahan nazar aayenge.'}</p></div>`:''}
 <p class="small muted" style="text-align:center;padding:14px 26px;line-height:1.6"> Request accept hone par hi private chat khulegi.<br>Kisi ka number ya email nahi dikhta.</p>
 </div>`;
 $('#backBtn').onclick=()=>{view=null;tab='chats';render()};
 const inp=$('#afQ');
 inp.oninput=()=>{addQ=inp.value;const pos=inp.selectionStart;addFriendsView();
  const n=$('#afQ');n.focus();n.setSelectionRange(pos,pos)};
 const refresh=async msg=>{await loadAll();if(msg)toast(msg);addFriendsView()};
 document.querySelectorAll('[data-afreq]').forEach(b=>b.onclick=async()=>{
  b.disabled=true;b.textContent='Bhej raha hai…';
  const old=allFriendships.find(x=>x.requester===me.id&&x.addressee===b.dataset.afreq);
  const{error}=old
   ?await sb.from('friendships').update({status:'pending'}).eq('id',old.id)
   :await sb.from('friendships').insert({requester:me.id,addressee:b.dataset.afreq});
  if(error){toast(error.message);await loadAll();return addFriendsView()}
  refresh('Friend request bhej di ')});
 document.querySelectorAll('[data-afcancel]').forEach(b=>b.onclick=async()=>{
  await sb.from('friendships').delete().eq('requester',me.id).eq('addressee',b.dataset.afcancel).eq('status','pending');
  refresh('Request wapas le li')});
 document.querySelectorAll('[data-afacc]').forEach(b=>b.onclick=async()=>{
  await sb.from('friendships').update({status:'accepted'}).eq('requester',b.dataset.afacc).eq('addressee',me.id);
  refresh('Dost ban gaya, ab chat kar sakte ho ')});
 document.querySelectorAll('[data-afrej]').forEach(b=>b.onclick=async()=>{
  await sb.from('friendships').update({status:'rejected'}).eq('requester',b.dataset.afrej).eq('addressee',me.id);
  refresh('Request reject kar di')});
 document.querySelectorAll('[data-afchat]').forEach(b=>b.onclick=()=>openChat(b.dataset.afchat));
 document.querySelectorAll('[data-afuser]').forEach(b=>b.onclick=()=>openCreatorProfile(b.dataset.afuser));
}
/* ---------- new chat ---------- */
function newChatView(){
 view={kind:'newchat'};
 const ids=friendIds().filter(id=>!blocks.includes(id)&&!isSecretKey('chat:'+id));
 app.innerHTML=`<div class="chathead"><button class="iconbtn" id="backBtn">${ic('back',23)}</button>
 <div class="grow" style="padding-left:4px"><div class="nm">New chat</div><div class="sub">${ids.length} dost</div></div>
 <button class="iconbtn" id="ncSearchBtn">${ic('search',22)}</button></div>
 <div class="main">
 <div class="searchwrap"><div class="searchbar">${ic('search',19)}<input id="ncQ" placeholder="Username se dost dhoondho" autocapitalize="none"></div></div>
 <div id="ncRes"></div>
 <button class="row" id="ncGroup"><div class="av grp" style="background:var(--grn);color:#fff">${ic('group',24)}</div>
 <div class="grow"><div class="name">New group</div></div></button>
 <button class="row" id="ncReq"><div class="av grp" style="background:var(--grn);color:#fff">${ic('adduser',24)}</div>
 <div class="grow"><div class="name">Friend requests</div><div class="preview">${requests.length?requests.length+(LANG==='ur'?' nayi request':(requests.length===1?' new request':' new requests')):(LANG==='ur'?'Koi nayi request nahi':'No new requests')}</div></div>
 ${requests.length?`<span class="badge">${requests.length}</span>`:''}</button>
 <h4 style="padding-left:14px">Dost</h4>
 ${ids.map(id=>{const p=profiles[id];if(!p)return '';return `<button class="row" data-chat="${id}">${av(p)}
  <div class="grow"><div class="name">${esc(p.name)}</div><div class="preview">${esc(aboutOf(p)||'@'+p.username)}</div></div></button>`}).join('')
  ||'<div class="empty">Abhi koi dost nahi hai.<br>Upar username likh kar dost dhoondho<br>aur friend request bhejo.</div>'}
 </div>`;
 $('#backBtn').onclick=()=>{view=null;tab='chats';render()};
 $('#ncGroup').onclick=()=>newGroupView();
 $('#ncReq').onclick=requestsSheet;
 $('#ncSearchBtn').onclick=()=>$('#ncQ').focus();
 document.querySelectorAll('[data-chat]').forEach(b=>b.onclick=()=>openChat(b.dataset.chat));
 let timer;
 $('#ncQ').oninput=e=>{clearTimeout(timer);timer=setTimeout(async()=>{
  const q=e.target.value.trim().toLowerCase().replace(/^@/,'');
  if(q.length<2){$('#ncRes').innerHTML='';return}
  const{data}=await sb.from('profiles').select('*').ilike('username',`%${q}%`).limit(10);
  $('#ncRes').innerHTML=(data||[]).filter(p=>p.id!==me.id&&(privOf(p).discoverable!==false||friendIds().includes(p.id))).map(p=>{const isF=friendIds().includes(p.id);
   return `<div class="row">${av(p)}<div class="grow"><div class="name">${esc(p.name)}</div>
   <div class="preview">@${esc(p.username)} · ${esc(p.city)}</div></div>
   ${isF?'<span class="green small">Dost hai </span>':blocks.includes(p.id)?'<span class="small muted">Block hai</span>'
    :(privOf(p).requests||'sab')!=='sab'?'<span class="small muted">Requests band hain</span>'
    :`<button class="btn sm" data-req="${p.id}">Request Bhejo</button>`}</div>`}).join('')
   ||'<div class="empty" style="padding:22px">Is username ka koi banda nahi mila</div>';
  document.querySelectorAll('[data-req]').forEach(b=>b.onclick=async()=>{
   const{error}=await sb.from('friendships').insert({requester:me.id,addressee:b.dataset.req});
   if(error)return toast(error.message.includes('duplicate')?'Request pehle se bheji hui hai':error.message);
   toast('Friend request bhej di');b.textContent='Bhej di ';b.disabled=true})},350)};
}
/* ---------- new group flow ---------- */
function newGroupView(selected=[]){
 view={kind:'newgroup'};
 const ids=friendIds().filter(id=>!blocks.includes(id)&&privOf(profiles[id]).groups!=='koi');
 app.innerHTML=`<div class="chathead"><button class="iconbtn" id="backBtn">${ic('back',23)}</button>
 <div class="grow" style="padding-left:4px"><div class="nm">New group</div>
 <div class="sub">${selected.length?selected.length+' dost chune':'Dost chuno'}</div></div></div>
 ${selected.length?`<div class="selchips">${selected.map(id=>`<span class="selchip">${av(profiles[id])}${esc(profiles[id]?.name.split(' ')[0]||'')}</span>`).join('')}</div>`:''}
 <div class="main">
 ${ids.map(id=>{const p=profiles[id];if(!p)return '';const on=selected.includes(id);
  return `<button class="row" data-mem="${id}"><div style="position:relative">${av(p)}
  ${on?`<span class="check on" style="position:absolute;bottom:-2px;right:-2px;width:20px;height:20px;font-size:12px"></span>`:''}</div>
  <div class="grow"><div class="name">${esc(p.name)}</div><div class="preview">${esc(aboutOf(p)||'@'+p.username)}</div></div></button>`}).join('')
  ||'<div class="empty"><div class="big"></div>Group ke liye pehle dost banao.<br>Username se dost dhoondh kar request bhejo.</div>'}
 </div>
 ${selected.length?`<button class="fab" id="ngNext" aria-label="Next">${ic('back',24)}</button>`:''}`;
 const fab=$('#ngNext');if(fab){fab.style.transform='rotate(180deg)';fab.onclick=()=>groupSubjectView(selected)}
 $('#backBtn').onclick=()=>{view=null;tab='chats';render()};
 document.querySelectorAll('[data-mem]').forEach(b=>b.onclick=()=>{
  const id=b.dataset.mem;selected=selected.includes(id)?selected.filter(x=>x!==id):[...selected,id];
  newGroupView(selected)});
}
function groupSubjectView(selected){
 view={kind:'groupsubject'};
 app.innerHTML=`<div class="chathead"><button class="iconbtn" id="backBtn">${ic('back',23)}</button>
 <div class="grow" style="padding-left:4px"><div class="nm">New group</div><div class="sub">Group ka naam rakho</div></div></div>
 <div class="main" style="padding:18px 20px">
 <div style="display:flex;align-items:center;gap:16px">
  <button type="button" class="av grp lg" id="gAv" style="width:64px;height:64px;font-size:30px" aria-label="Group photo lagao">${ic('group',28)}</button>
  <input id="gPhoto" type="file" accept="image/*" hidden>
  <div class="field" style="flex:1;margin:0"><label>Group ka naam</label><input id="gName" placeholder="Cricket Dost"></div></div>
 <div class="field"><label>Description (chaaho to)</label><input id="gDesc" placeholder="Kal match hai kya?"></div>
 <div class="field"><label>Icon (emoji)</label><input id="gIcon" value="👥" maxlength="4"></div>
 <div class="field"><label>Rang</label><input id="gColor" type="color" value="#00a884" style="height:44px;padding:2px"></div>
 <p class="small muted">${selected.length} dost add honge: ${selected.map(id=>esc(profiles[id]?.name||'')).join(', ')}</p>
 <button class="btn" id="gGo" style="margin-top:12px">Group Banao</button></div>`;
 $('#backBtn').onclick=()=>newGroupView(selected);
 let gBlob=null;
 $('#gAv').onclick=()=>$('#gPhoto').click();
 $('#gPhoto').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  const b=await cropPhoto(f,'Group Photo Crop Karo');if(!b)return;gBlob=b;
  $('#gAv').innerHTML=`<img src="${URL.createObjectURL(b)}" alt="">`;
  toast('Group photo tayyar hai')};
 $('#gIcon').oninput=e=>{if(!gBlob)$('#gAv').textContent=e.target.value||''};
 $('#gColor').oninput=e=>{$('#gAv').style.background=e.target.value};
 $('#gGo').onclick=async()=>{const goBtn=$('#gGo');if(goBtn.disabled)return;goBtn.disabled=true;
  const name=$('#gName').value.trim();if(!name){goBtn.disabled=false;return toast('Group ka naam likho')}
  let gIcon=$('#gIcon').value||'';
  if(gBlob){const u=await uploadPhoto(gBlob,'group-');if(!u)return;gIcon=u}
  const{data,error}=await sb.from('groups').insert({name,description:$('#gDesc').value.trim(),
   icon:gIcon,color:$('#gColor').value,owner:me.id}).select().single();
  if(error){goBtn.disabled=false;return toast(error.message)}
  const{error:memErr}=await sb.from('group_members').insert([me.id,...selected].map(user_id=>({group_id:data.id,user_id})));
  if(memErr){goBtn.disabled=false;return toast('Group bana lekin dost add nahi hue, dobara try karo')}
  await loadAll();view={kind:'group',id:data.id,title:name};renderView();toast('Group ban gaya')};
}

/* ---------- video status helpers (v11) ---------- */
const VID_EXT=/\.(mp4|webm|mov|m4v)(\?|#|$)/i;
function isVideoStatus(s){return !!(s&&s.image_url&&VID_EXT.test(s.image_url))}
function statusMeta(s){const m={d:0,s:0,e:0};try{const h=(s.image_url||'').split('#')[1]||'';m.ov=ovDecode(h);
 new URLSearchParams(h).forEach((v,k)=>{if(k in m)m[k]=parseFloat(v)||0})}catch(e){}
 if(!m.e&&m.d)m.e=m.d;return m}
function statusBaseUrl(s){return (s.image_url||'').split('#')[0]}
/* v17 lip-sync: status video pehle POORI download karke blob se chalao (GupShup ki tarah).
   Streaming (range requests) par phone video ki awaaz/lips alag ho jate thay. */
const statusBlobCache=new Map();
let pendingStatuses=[]; /* v25: optimistic status — Send dabate hi nazar, upload background mein */ /* statusId -> blob URL, is session ke liye */
let viewerAbort=null;
async function downloadStatusBlob(s,onProgress,signal){
 const cached=statusBlobCache.get(s.id);if(cached)return cached;
 const res=await fetch(statusBaseUrl(s),{signal,cache:'force-cache'}); /* v42: dobara download nahi */
 if(!res.ok||!res.body)throw new Error('download fail');
 const total=parseInt(res.headers.get('content-length')||'0',10);
 if(total>25*1024*1024)throw new Error('too big');
 const reader=res.body.getReader(),chunks=[];let got=0;
 for(;;){const{done,value}=await reader.read();if(done)break;
  chunks.push(value);got+=value.length;
  if(got>25*1024*1024){try{await reader.cancel()}catch(e){}throw new Error('too big')}
  if(onProgress)onProgress(total?Math.min(99,Math.round(got/total*100)):0,got);}
 const type=res.headers.get('content-type')||'video/mp4';
 const url=URL.createObjectURL(new Blob(chunks,{type}));
 statusBlobCache.set(s.id,url);
 while(statusBlobCache.size>6){const k=statusBlobCache.keys().next().value;
  if(k===s.id)break;URL.revokeObjectURL(statusBlobCache.get(k));statusBlobCache.delete(k);}
 return url;}
function fmtDur(sec){sec=Math.max(0,Math.round(sec||0));return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')}
/* chat media: body = [photo|video|voice]url#d=seconds + optional newline caption */
/* v60: call record GupShup ki tarah chhoti si darmiyan wali line.
   Naya format [call]voice|missed / [call]video|1:27 hai; purane
   " Voice call · jawab nahi mila" walay record bhi isi style mein
   dikhenge, baray haray bubble mein nahi. */
function callRecord(body){
 const b=String(body||'').trim();
 let m=/^\[call\](voice|video)\|([^\s]+)$/.exec(b);
 if(m){const kind=m[1],detail=m[2];
  const dur=/^\d+:\d{2}(:\d{2})?$/.test(detail)?detail:'';
  return{kind,missed:!dur,label:dur?(kind==='video'?'Video call':'Voice call')+' · '+dur
   :'Missed '+(kind==='video'?'video':'voice')+' call'}}
 m=/^(?:📞|🎥)?\s*(Voice|Video) call(?:\s*·\s*(.+))?$/i.exec(b);
 if(!m)return null;
 const kind=m[1].toLowerCase(),detail=(m[2]||'').trim();
 const dur=/^\d+:\d{2}(:\d{2})?$/.test(detail)?detail:'';
 return{kind,missed:!dur,label:dur?(kind==='video'?'Video call':'Voice call')+' · '+dur
  :'Missed '+(kind==='video'?'video':'voice')+' call'};
}
function msgMedia(body){
 const m=/^\[(photo|video|voice|sticker)\](\S+)(?:\n([\s\S]*))?$/.exec(String(body||''));
 if(!m)return null;
 const raw=m[2],hash=raw.split('#')[1]||'';
 let d=0,cs=0,ce=0;try{const q=new URLSearchParams(hash);
  d=parseFloat(q.get('d'))||0;cs=parseFloat(q.get('s'))||0;ce=parseFloat(q.get('e'))||0}catch(e){}
 let w='';try{w=new URLSearchParams(hash).get('w')||''}catch(e){}
 return{kind:m[1],url:raw.split('#')[0],d,s:cs,e:ce,w,ov:ovDecode(hash),caption:m[3]||''};
}
function mediaLabel(body){
 const rp=parseReply(body);if(rp)body=rp.rest;
 const cr=callRecord(body);
 if(cr)return cr.label;
 const md=msgMedia(body);
 if(!md)return String(body||'');
 const base=LANG==='ur'?(md.kind==='photo'?'Photo bheji hai':md.kind==='video'?'Video bheji hai':md.kind==='sticker'?'Sticker bheja hai':'Voice message'+(md.d?' ('+fmtDur(md.d)+')':'')):(md.kind==='photo'?'Photo':md.kind==='video'?'Video':md.kind==='sticker'?'Sticker':'Voice message'+(md.d?' ('+fmtDur(md.d)+')':''));
 return md.caption?base+' · '+md.caption:base;
}
/* ---------- v48: Videos tab (Videos style feed) ---------- */
let feedVideos=[],feedLikes=[],feedComments=[],myFollows=[],myFollowers=[],feedSaves=[],feedReposts=[],feedShares=[],feedMode='foryou',feedQ='',feedOk=true,feedLoaded=false,feedCleaned=false,feedObs=null,feedFreshAt=0,feedMoreBusy=false,feedMoreDone=false;
function saveFeedCache(){try{
  const j=JSON.stringify({uid:me?me.id:'',v:feedVideos.slice(0,30),l:feedLikes,c:feedComments.slice(-200),f:myFollows});
  if(j.length<900000)localStorage.setItem('gupshup_feed_cache',j)}catch(e){}}
function hydrateFeedCache(){try{
  const c=JSON.parse(localStorage.getItem('gupshup_feed_cache')||'null');
  if(!c||!c.v||!c.v.length||(c.uid&&me&&c.uid!==me.id))return false;
  feedVideos=c.v.filter(x=>!blocks.includes(x.user_id));
  if(!feedVideos.length)return false;
  feedLikes=c.l||[];feedComments=c.c||[];myFollows=c.f||[];return true}catch(e){return false}}
let feedCommentLikes=[],feedFocusId=null;const feedViewed=new Set();
/* v53: upload/profile/comments/sheet khule, dusra tab, ya app background
   jaye to feed video khud ruk jaye; wapas aane par wahin se chale
   (sirf agar pehle chal rahi thi — khud pause ki ho to nahi chalegi). */
let feedResumeVid=null,feedOverlayOpen=false,feedBgHold=false,feedUserPausedId=null;
function pauseFeedForOverlay(){
 const v=[...document.querySelectorAll('.vslide video')].find(x=>!x.paused&&!x.ended);
 if(v)feedResumeVid=v;
 document.querySelectorAll('.vslide video').forEach(x=>x.pause());}
function maybeResumeFeed(){
 if(feedOverlayOpen||feedBgHold||document.visibilityState!=='visible')return;
 if(tab!=='videos'||view)return;
 const v=feedResumeVid;feedResumeVid=null;
 if(!v||!document.contains(v))return;
 const slide=v.closest('.vslide');if(!slide||feedUserPausedId===slide.dataset.vid)return;
 const sc=$('#feedScroll');
 if(sc){const r=slide.getBoundingClientRect(),sr=sc.getBoundingClientRect();
  const vis=Math.min(r.bottom,sr.bottom)-Math.max(r.top,sr.top);
  if(vis<r.height*0.5)return}
 const ic=slide.querySelector('.vplayic');
 v.play().then(()=>{if(ic)ic.style.display='none'})
  .catch(()=>{v.muted=true;v.play().then(()=>{if(ic)ic.style.display='none'}).catch(()=>{})});}
function feedOverlayCheck(){
 const open=!!document.querySelector('.cprofile,.upflow,.vsearch,#viewer')||[...document.querySelectorAll('.modal')].some(m=>!m.querySelector('.vcsheet'));
 if(open&&!feedOverlayOpen){feedOverlayOpen=true;pauseFeedForOverlay()}
 else if(!open&&feedOverlayOpen){feedOverlayOpen=false;maybeResumeFeed()}}
new MutationObserver(feedOverlayCheck).observe(document.body,{childList:true});
document.addEventListener('visibilitychange',()=>{
 if(document.visibilityState==='hidden'){feedBgHold=true;pauseFeedForOverlay()}
 else{feedBgHold=false;maybeResumeFeed()}});
window.addEventListener('pagehide',()=>pauseFeedForOverlay());
const fmtN=n=>{n=+n||0;return n>=1e6?(n/1e6).toFixed(1).replace(/\.0$/,'')+'M':n>=1e3?(n/1e3).toFixed(1).replace(/\.0$/,'')+'K':String(n)};
const heartSvg=f=>`<svg viewBox="0 0 24 24" width="34" height="34" fill="${f?'#fe2c55':'none'}" stroke="${f?'#fe2c55':'#fff'}" stroke-width="1.9" stroke-linejoin="round"><path d="M12 20.7C6.4 17 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7.1-9 10.8z"/></svg>`;
const cmtSvg=`<svg viewBox="0 0 24 24" width="33" height="33" fill="#fff"><path d="M12 3C6.5 3 2 6.9 2 11.8c0 2.7 1.4 5.2 3.7 6.7-.2 1.2-.7 2.6-1.5 3.7 2-.2 4-1 5.4-2 .8.2 1.6.3 2.4.3 5.5 0 10-3.9 10-8.7S17.5 3 12 3z"/></svg>`;
const shareSvg=`<svg viewBox="0 0 24 24" width="32" height="32" fill="#fff"><path d="M13 5.2V3l8 7-8 7v-2.2C7 14.8 4.3 16.6 2.5 20 2.7 13.5 5.6 8.6 13 5.2z"/></svg>`;
/* v129: videos ka koi auto-delete nahi — jab tak banda khud delete na kare, video rehti hai */
/* v112: Post options (location/link/language/disclosure/reuse/HQ/18+).
   Asal columns supabase/video-post-options-v112.sql mein hain; jab tak woh
   SQL nahi chalta, ye maloomat caption ke aakhir mein chhupi hui jaati hai
   aur har jagah caption se alag karke dikhai jaati hai — fake kuch nahi. */
const VID_LANGS=[['ur','Urdu'],['en','English'],['hi','Hindi'],['ps','Pashto'],
 ['pa','Punjabi'],['sd','Sindhi'],['bal','Balochi'],['ar','Arabic'],['other','Other']];
const vidLangName=c=>(VID_LANGS.find(x=>x[0]===c)||[])[1]||'';
const VMETA_SEP='\u001fGS1\u001f';
function capOf(v){return String(v?.caption||'').split(VMETA_SEP)[0].trim()}
function vMeta(v){
 if(!v)return{reuse:true,highQuality:true};
 if(v.location!==undefined||v.link_url!==undefined||v.language!==undefined||
    v.disclosure!==undefined||v.allow_reuse!==undefined)
  return{location:v.location||'',link:v.link_url||'',language:v.language||'',
   disclosure:v.disclosure||'',reuse:v.allow_reuse!==false,
   highQuality:v.high_quality!==false,adult:!!v.adult_only,
   ovText:'',ovSticker:'',filter:''};
 const parts=String(v.caption||'').split(VMETA_SEP);
 if(parts.length>1){try{const m=JSON.parse(decodeURIComponent(parts[1]));
  return{location:m.loc||'',link:m.link||'',language:m.lang||'',
   disclosure:m.dis||'',reuse:m.reuse!==false,highQuality:m.hq!==false,
   adult:!!m.adult,ovText:m.txt||'',ovSticker:m.stk||'',filter:m.filt||'',speed:m.spd||1}}catch(e){}}
 return{location:'',link:'',language:'',disclosure:'',reuse:true,highQuality:true,adult:false}}
function vMetaToken(m){
 return VMETA_SEP+encodeURIComponent(JSON.stringify({loc:m.location||'',
  link:m.link||'',lang:m.language||'',dis:m.disclosure||'',
  reuse:m.reuse!==false,hq:m.highQuality!==false,adult:!!m.adult,
  txt:m.ovText||'',stk:m.ovSticker||'',filt:m.filter||'',spd:m.speed||1}))}
const VID_FILTERS={vivid:'saturate(1.5) contrast(1.08)',warm:'sepia(.35) saturate(1.25)',
 cool:'hue-rotate(12deg) saturate(1.15)',bw:'grayscale(1) contrast(1.05)',
 candy:'saturate(1.9) hue-rotate(-12deg) brightness(1.08)',sunset:'sepia(.5) hue-rotate(-18deg) saturate(1.6)',
 neon:'saturate(2.2) contrast(1.25) hue-rotate(28deg)',dream:'brightness(1.15) saturate(1.3) contrast(.92)',
 retro:'sepia(.65) contrast(1.1) brightness(.95)'};
const vidFilterCss=f=>VID_FILTERS[f]||'';
async function loadFeed(){
 try{
  /* v129: 7-day auto-delete khatam — videos khud delete nahi hoti,
     purani videos profile aur feed mein rehti hain. */
  feedMoreDone=false;
  const{data,error}=await sb.from('videos').select('*').order('created_at',{ascending:false}).limit(60);
  if(error)throw error;
  feedVideos=(data||[]).filter(v=>!blocks.includes(v.user_id));
  feedOk=true;
  const ids=feedVideos.map(v=>v.id);
  /* v119 speed: saari feed queries ek hi round mein, pehle 3 round thay */
  const[l,c,f,sv,rp,sh,fl]=await Promise.all([
   ids.length?sb.from('video_likes').select('*').in('video_id',ids):{data:[]},
   ids.length?sb.from('video_comments').select('*').in('video_id',ids).order('created_at',{ascending:true}):{data:[]},
   sb.from('follows').select('*').eq('follower_id',me.id),
   ids.length?sb.from('video_saves').select('*').in('video_id',ids):{data:[]},
   ids.length?sb.from('video_reposts').select('*').in('video_id',ids).order('created_at',{ascending:false}).limit(300):{data:[]},
   ids.length?sb.from('video_shares').select('id,video_id,user_id').in('video_id',ids):{data:[]},
   sb.from('follows').select('follower_id').eq('following_id',me.id)]);
  feedLikes=l.data||[];feedComments=c.data||[];myFollows=(f.data||[]).map(x=>x.following_id);
  feedSaves=sv.error?[]:(sv.data||[]);feedReposts=rp.error?[]:(rp.data||[]);
  feedShares=sh.error?[]:(sh.data||[]);myFollowers=fl.error?[]:(fl.data||[]).map(x=>x.follower_id);
  try{const cl=ids.length?await sb.from('video_comment_likes').select('*').in('comment_id',feedComments.map(x=>x.id).slice(0,300)):{data:[]};
   feedCommentLikes=cl.error?[]:(cl.data||[])}catch(e){feedCommentLikes=[]}
 }catch(e){feedOk=false;if(!feedVideos.length)hydrateFeedCache()}
 feedLoaded=true;feedFreshAt=Date.now();saveFeedCache();
}
async function loadMoreFeed(){
 if(feedMoreBusy||feedMoreDone||!feedVideos.length)return;
 feedMoreBusy=true;
 try{
  const oldest=[...feedVideos].sort((a,b)=>new Date(a.created_at)-new Date(b.created_at))[0];
  const{data,error}=await sb.from('videos').select('*').lt('created_at',oldest.created_at)
   .order('created_at',{ascending:false}).limit(40);
  if(error)throw error;
  const fresh=(data||[]).filter(v=>!blocks.includes(v.user_id)&&canSeeVideo(v)
   &&!feedVideos.some(x=>x.id===v.id));
  if(!data||data.length<40)feedMoreDone=true;
  if(fresh.length){
   const ids=fresh.map(v=>v.id);
   const[l,c,sv,sh]=await Promise.all([
    sb.from('video_likes').select('*').in('video_id',ids),
    sb.from('video_comments').select('*').in('video_id',ids).order('created_at',{ascending:true}),
    sb.from('video_saves').select('*').in('video_id',ids),
    sb.from('video_shares').select('id,video_id,user_id').in('video_id',ids)]);
   feedVideos=feedVideos.concat(fresh);
   feedLikes=feedLikes.concat((l.data||[]).filter(x=>!feedLikes.some(y=>y.video_id===x.video_id&&y.user_id===x.user_id)));
   feedComments=feedComments.concat((c.data||[]).filter(x=>!feedComments.some(y=>y.id===x.id)));
   if(!sv.error)feedSaves=feedSaves.concat((sv.data||[]).filter(x=>!feedSaves.some(y=>y.video_id===x.video_id&&y.user_id===x.user_id)));
   if(!sh.error)feedShares=feedShares.concat(sh.data||[]);
   if(tab==='videos'&&!view&&!document.querySelector('.modal,.cprofile,.upflow,.vsearch')){
    const sc=$('#feedScroll'),top=sc?sc.scrollTop:0;
    renderVideos();
    const sc2=$('#feedScroll');if(sc2)sc2.scrollTop=top;
   }
  }
 }catch(e){}
 feedMoreBusy=false;
}
const vLikes=id=>feedLikes.filter(x=>x.video_id===id);
const vComments=id=>feedComments.filter(x=>x.video_id===id);
const iLikedVideo=id=>feedLikes.some(x=>x.video_id===id&&x.user_id===me.id);
const vSaves=id=>feedSaves.filter(x=>x.video_id===id);
const vShares=id=>feedShares.filter(x=>x.video_id===id);
const iSavedVideo=id=>feedSaves.some(x=>x.video_id===id&&x.user_id===me.id);
const iRepostedVideo=id=>feedReposts.some(x=>x.video_id===id&&x.user_id===me.id);
const bookmarkSvg=f=>`<svg viewBox="0 0 24 24" width="32" height="32" fill="${f?'#fac107':'#fff'}"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.2L5 21V4a1 1 0 0 1 1-1z"/></svg>`;
const _busyKeys=new Set();
async function toggleVideoSave(id){
 if(_busyKeys.has('save'+id))return;_busyKeys.add('save'+id);
 try{await toggleVideoSaveInner(id)}finally{_busyKeys.delete('save'+id)}
}
async function toggleVideoSaveInner(id){
 const was=iSavedVideo(id);
 if(was){feedSaves=feedSaves.filter(x=>!(x.video_id===id&&x.user_id===me.id));
  const{error}=await sb.from('video_saves').delete().eq('video_id',id).eq('user_id',me.id);
  if(error){feedSaves.push({video_id:id,user_id:me.id});toast('Save khatam nahi hua')}}
 else{feedSaves.push({video_id:id,user_id:me.id,created_at:new Date().toISOString()});
  const{error}=await sb.from('video_saves').insert({video_id:id,user_id:me.id});
  if(error){feedSaves=feedSaves.filter(x=>!(x.video_id===id&&x.user_id===me.id));toast('Save nahi hua, dobara try karo')}}
 document.querySelectorAll(`[data-savecount="${id}"]`).forEach(e=>e.textContent=fmtN(vSaves(id).length));
 document.querySelectorAll(`[data-vsave="${id}"]`).forEach(e=>{e.classList.toggle('saved',iSavedVideo(id));
  const ic3=e.querySelector('.vic');if(ic3)ic3.innerHTML=bookmarkSvg(iSavedVideo(id))});
}
async function toggleVideoRepost(id){
 if(_busyKeys.has('repost'+id))return;_busyKeys.add('repost'+id);
 try{await toggleVideoRepostInner(id)}finally{_busyKeys.delete('repost'+id)}
}
async function toggleVideoRepostInner(id){
 const v=feedVideos.find(x=>x.id===id);
 if(v&&v.user_id===me.id)return toast('Apni video repost nahi hoti');
 if(v&&vMeta(v).reuse===false&&!iRepostedVideo(id))
  return toast('Reuse is turned off for this video');
 const was=iRepostedVideo(id);
 if(was){feedReposts=feedReposts.filter(x=>!(x.video_id===id&&x.user_id===me.id));
  const{error}=await sb.from('video_reposts').delete().eq('video_id',id).eq('user_id',me.id);
  if(error){feedReposts.push({video_id:id,user_id:me.id,created_at:new Date().toISOString()});toast('Repost khatam nahi hua')}}
 else{feedReposts.unshift({video_id:id,user_id:me.id,created_at:new Date().toISOString()});
  const{error}=await sb.from('video_reposts').insert({video_id:id,user_id:me.id});
  if(error){feedReposts=feedReposts.filter(x=>!(x.video_id===id&&x.user_id===me.id));toast('Repost nahi hua, dobara try karo')}}
 document.querySelectorAll(`[data-repostcount="${id}"]`).forEach(e=>e.textContent=fmtN(feedReposts.filter(x=>x.video_id===id).length));
 document.querySelectorAll(`[data-vrepost="${id}"]`).forEach(e=>e.classList.toggle('saved',iRepostedVideo(id)));
}
const canSeeVideo=v=>{
 if(v.user_id===me.id)return true;
 const pr=privOf(profiles[v.user_id]);
 if(pr.privateAccount&&!myFollows.includes(v.user_id)&&relState(v.user_id)!=='friend')return false;
 return !v.audience||v.audience==='everyone'
  ||(v.audience==='friends'&&relState(v.user_id)==='friend')
  ||(v.audience==='close'&&(pr.closeFriends||[]).includes(me.id));};
const repostOf=v=>feedReposts.find(r=>r.video_id===v.id&&(r.user_id===me.id||myFollows.includes(r.user_id)));
const feedTime=v=>Math.max(new Date(v.created_at).getTime(),
 ...(feedReposts.filter(r=>r.video_id===v.id&&(r.user_id===me.id||myFollows.includes(r.user_id)))
   .map(r=>new Date(r.created_at).getTime())));
/* v115 For You algorithm: score = tazgi (nayi video ko mauqa, umar ke saath kam)
   + asal like/comment/share/save/repost counts + views ke hisaab se pasand ki sharah
   + follow kiya hua + dost + apna sheher + is phone par pehle dekhi/skip ki gayi.
   Doosron ka watch time server par nahi hai, is liye woh score mein nahi hai. */
const feedSessionStart=Date.now();
/* v116: is phone ki pasand seekhna — jin creators/tags ki videos like,
   save ya poori dekhi, un jaisi videos upar; jin par Not interested
   kiya, woh creator/tag neeche. Sab on-device, koi fake signal nahi. */
function fyInterest(){
 const creators={},tags={};
 const bump=(v,w)=>{if(!v||v.user_id===me.id)return;
  creators[v.user_id]=(creators[v.user_id]||0)+w;
  vsTagsOf(v).forEach(t=>{const k=t.toLowerCase();tags[k]=(tags[k]||0)+w})};
 feedLikes.filter(x=>x.user_id===me.id)
  .forEach(x=>bump(feedVideos.find(v=>v.id===x.video_id),3));
 feedSaves.filter(x=>x.user_id===me.id)
  .forEach(x=>bump(feedVideos.find(v=>v.id===x.video_id),4));
 const watch=lsGet('feedWatch',{});
 Object.keys(watch).forEach(id=>{const w=watch[id];
  if(w.full||(w.loops||0)>=1)bump(feedVideos.find(v=>v.id===id),2);
  else if(w.skip)bump(feedVideos.find(v=>v.id===id),-2)});
 const aff=lsGet('creatorAffinity',{});
 Object.keys(aff).forEach(uid=>{creators[uid]=(creators[uid]||0)+aff[uid]});
 return{creators,tags,
  niCreators:lsGet('niCreators',[]),niTags:lsGet('niTags',[])};
}
function fyScore(v,now,watch,interest,creatorVidCount){
 const ageH=Math.max(0,(now-feedTime(v))/3600000);
 let s=60*Math.exp(-ageH/18);
 const likes=vLikes(v.id).length,cmtsList=vComments(v.id),cmts=cmtsList.length,
  shrs=vShares(v.id).length,savs=vSaves(v.id).length,
  reps=feedReposts.filter(x=>x.video_id===v.id).length,
  views=Math.max(+v.views||0,likes);
 s+=Math.log1p(likes)*14+Math.log1p(cmts)*18+Math.log1p(shrs)*20
   +Math.log1p(savs)*10+Math.log1p(reps)*16+Math.log1p(views)*3;
 /* comment quality: lambe asal comments aur replies zyada wazan */
 if(cmts){const q=cmtsList.reduce((a,c)=>a+Math.min(3,String(c.body||'').length/40)
   +(c.parent_id?1.5:0),0)/cmts;s+=Math.min(12,q*4)}
 /* rates: views ke hisaab se pasand — share/save/repost sab se zyada */
 if(views>=5)s+=Math.min(45,(likes+2*cmts+3*shrs+2*savs+2*reps)/views*40);
 if(myFollows.includes(v.user_id))s+=25;
 else if(relState(v.user_id)==='friend')s+=15;
 const p=profiles[v.user_id]||{};
 if(me.city&&p.city&&String(p.city).trim().toLowerCase()===String(me.city).trim().toLowerCase())s+=12;
 /* naye creator ko pehla mauqa: kam videos + taaza video = boost */
 if(v.user_id!==me.id&&(creatorVidCount[v.user_id]||0)<=2&&ageH<48)s+=10;
 /* v125: naye bande ki PEHLI video ko khaas dhyaan — pehle 3 din,
    kam views par bara boost, taake like/comment mile aur woh wapas aaye */
 if(v.user_id!==me.id&&v._firstVid&&ageH<72&&views<100)s+=35;
 /* seekhi hui pasand / na-pasand */
 if(interest&&v.user_id!==me.id){
  s+=Math.max(-20,Math.min(30,(interest.creators[v.user_id]||0)*2));
  vsTagsOf(v).forEach(t=>{const k=t.toLowerCase();
   s+=Math.max(-8,Math.min(12,(interest.tags[k]||0)*1.5));
   if(interest.niTags.includes(k))s-=18});
  if(interest.niCreators.includes(v.user_id))s-=30;
 }
 const w=watch[v.id];
 if(w&&w.at<feedSessionStart&&v.user_id!==me.id){
  if((w.loops||0)>=1)s+=iLikedVideo(v.id)?14:-6; /* dobara dekhi = pasand */
  else if(w.skip)s-=35;
  else if(w.full)s+=iLikedVideo(v.id)?10:-10;
  else if(w.sec>=8)s+=iLikedVideo(v.id)?8:-18;
  else s-=25;
 }
 return s;
}
function fyOrder(list){
 const now=Date.now(),watch=lsGet('feedWatch',{}),interest=fyInterest();
 const creatorVidCount={};
 list.forEach(v=>creatorVidCount[v.user_id]=(creatorVidCount[v.user_id]||0)+1);
 const firstByCreator={};
 list.forEach(v=>{const t=feedTime(v);
  if(!firstByCreator[v.user_id]||t<firstByCreator[v.user_id].t)firstByCreator[v.user_id]={id:v.id,t}});
 list.forEach(v=>{v._firstVid=firstByCreator[v.user_id]?.id===v.id&&(creatorVidCount[v.user_id]||0)<=3});
 const scored=list.map(v=>({v,s:fyScore(v,now,watch,interest,creatorVidCount)}))
  .sort((a,b)=>b.s-a.s||feedTime(b.v)-feedTime(a.v)).map(x=>x.v);
 /* diversity: ek hi creator lagataar na aaye (doosra maujood ho to) */
 const diversify=()=>{for(let i=1;i<scored.length;i++){
  if(scored[i].user_id===scored[i-1].user_id){
   let j=scored.findIndex((x,k)=>k>i&&x.user_id!==scored[i].user_id);
   if(j>0){const[t]=scored.splice(j,1);scored.splice(i,0,t)}
   else{ /* aakhir mein chipak gaya: peeche kisi aur se badal do */
    for(let k=i-2;k>=0;k--){
     if(scored[k].user_id!==scored[i].user_id
       &&(k===0||scored[k-1].user_id!==scored[i].user_id)
       &&scored[k+1].user_id!==scored[i].user_id){
      const[t]=scored.splice(i,1);scored.splice(k,0,t);break}}}}}};
 diversify();
 /* exploration: har ~7vi jagah ek taaza kam-views video ko mauqa,
    taake naye creators bhi test hon (asal views par, fake nahi) */
 const fresh=scored.filter(v=>v.user_id!==me.id&&(+v.views||0)<20
  &&now-feedTime(v)<24*3600000&&!watch[v.id])
  .sort((a,b)=>(b._firstVid?1:0)-(a._firstVid?1:0));
 let fi=0;
 for(let i=3;i<scored.length&&fi<fresh.length;i+=7){
  const cand=fresh[fi++];
  const at=scored.indexOf(cand);
  if(at>i){scored.splice(at,1);scored.splice(i,0,cand)}}
 diversify();
 return scored;
}
function recordFeedWatch(id,sec,dur){
 if(!id||sec<0.3)return;
 const watch=lsGet('feedWatch',{});
 const old=watch[id]||{};
 watch[id]={sec:Math.max(old.sec||0,Math.round(sec*10)/10),
  full:!!old.full||(dur>0&&sec>=dur*0.8)||sec>=20,
  loops:(old.loops||0)+(dur>2&&sec>=dur*1.05?1:0),
  views:(old.views||0)+1,
  skip:sec<2&&!old.full&&!(old.sec>=8)&&!(old.loops>=1),at:Date.now()};
 const keys=Object.keys(watch);
 if(keys.length>300)keys.sort((a,b)=>watch[a].at-watch[b].at)
  .slice(0,keys.length-300).forEach(k=>delete watch[k]);
 lsSet('feedWatch',watch);
}
function feedList(){
 let list=feedVideos.filter(canSeeVideo);
 const _ni=lsGet('notInterested',[]);if(_ni.length)list=list.filter(v=>v.user_id===me.id||!_ni.includes(v.id));
 if(settings().privacy.restricted)list=list.filter(v=>!vMeta(v).adult);
 if(feedMode==='following')list=list.filter(v=>myFollows.includes(v.user_id)||v.user_id===me.id||!!repostOf(v));
 list=feedMode==='following'||feedQ
  ?[...list].sort((a,b)=>feedTime(b)-feedTime(a))
  :fyOrder(list);
 if(feedQ){const q=feedQ.toLowerCase().replace(/^#/,'');
  list=list.filter(v=>{const p=profiles[v.user_id]||{};
   const m=vMeta(v);return (capOf(v)+' '+(v.hashtags||'')+' '+(p.name||'')+' '+(p.username||'')+' '+m.location+' '+vidLangName(m.language)).toLowerCase().includes(q)})}
 return list;
}

/* v55: comment button long-press = side emoji quick react/comment.
   Emoji tap = wohi emoji comment ban kar post. Neeche input bhi hai.
   Normal tap = comments sheet khulti hai (pehle jaisa). */
async function postVideoComment(id,body){
 body=String(body||'').trim();if(!body)return false;
 const v=feedVideos.find(x=>x.id===id);
 if(v&&v.comments_on===false){toast('Is video par comments band hain');return false}
 const{data,error}=await sb.from('video_comments')
  .insert({video_id:id,user_id:me.id,body}).select().single();
 if(error){toast('Comment nahi gaya, dobara try karo');return false}
 feedComments.push(data);
 document.querySelectorAll(`[data-commentcount="${id}"]`)
  .forEach(e=>e.textContent=fmtN(vComments(id).length));
 if(navigator.vibrate)navigator.vibrate(25);
 return true;
}
function closeQuickReact(){document.querySelector('.vqreact')?.remove()}
function openQuickReact(btn,id){
 closeQuickReact();
 const v=feedVideos.find(x=>x.id===id);
 if(v&&v.comments_on===false)return toast('Is video par comments band hain');
 if(navigator.vibrate)navigator.vibrate(35);
 const r=btn.getBoundingClientRect();
 const panel=document.createElement('div');panel.className='vqreact';
 panel.innerHTML=`<div class="vqemos">${['❤️','😂','🔥','👏','😍','🙏','💯','😮']
   .map(e=>`<button data-vqemo="${e}" aria-label="Emoji comment">${e}</button>`).join('')}</div>
  <div class="vqform"><input id="vqIn" placeholder="Comment likho…" maxlength="300" autocomplete="off">
   <button id="vqSend" aria-label="Bhejo">${ic('send',20)}</button></div>`;
 document.body.append(panel);
 const pw=panel.offsetWidth,ph=panel.offsetHeight;
 panel.style.right=Math.max(8,innerWidth-r.left+10)+'px';
 panel.style.top=Math.min(Math.max(70,r.top+r.height/2-ph/2),innerHeight-ph-90)+'px';
 const fly=emo=>{const f=document.createElement('div');f.className='vqfly';f.textContent=emo;
  f.style.right=(innerWidth-r.left+6)+'px';f.style.top=(r.top-6)+'px';
  document.body.append(f);setTimeout(()=>f.remove(),1100)};
 panel.querySelectorAll('[data-vqemo]').forEach(b=>b.onclick=async()=>{
  const emo=b.dataset.vqemo;fly(emo);closeQuickReact();
  if(await postVideoComment(id,emo))toast('Comment ho gaya '+emo)});
 const inp=panel.querySelector('#vqIn');
 const send=async()=>{const body=inp.value.trim();if(!body)return;
  closeQuickReact();if(await postVideoComment(id,body))toast('Comment ho gaya ')};
 panel.querySelector('#vqSend').onclick=send;
 inp.onkeydown=e=>{if(e.key==='Enter')send()};
 setTimeout(()=>{const off=e=>{if(!panel.contains(e.target)){closeQuickReact();
   document.removeEventListener('pointerdown',off,true)}};
  document.addEventListener('pointerdown',off,true)},60);
}
function wireCommentButton(b){
 let timer=null,long=false,sx=0,sy=0;
 const cancel=()=>{if(timer){clearTimeout(timer);timer=null}};
 b.addEventListener('pointerdown',e=>{long=false;sx=e.clientX;sy=e.clientY;cancel();
  timer=setTimeout(()=>{long=true;openQuickReact(b,b.dataset.vcomment)},450)});
 b.addEventListener('pointermove',e=>{
  if(Math.abs(e.clientX-sx)>12||Math.abs(e.clientY-sy)>12)cancel()});
 ['pointerup','pointercancel','pointerleave'].forEach(ev=>b.addEventListener(ev,cancel));
 b.addEventListener('contextmenu',e=>e.preventDefault());
 b.onclick=()=>{if(long){long=false;return}closeQuickReact();
  videoCommentsSheet(b.dataset.vcomment)};
}

/* ---------- v56: Videos search — poora Videos jaisa real search page
   Live suggestions, recent searches, asal trending hashtags,
   tabs Videos / Users / Hashtags, video grid, follow. ---------- */
let vsMode='home',vsTab='videos',vsQ='',vsRes=null,vsTrend=null,vsTrendAt=0,vsSeq=0,vsDeb=null;
const vsRecentKey=()=>'gupshup_vsearch_recent_'+(me?me.id:'');
function vsRecent(){try{return JSON.parse(localStorage.getItem(vsRecentKey())||'[]')}catch(e){return[]}}
function vsSaveRecent(q){q=String(q||'').trim();if(!q)return;
 let r=vsRecent().filter(x=>x.toLowerCase()!==q.toLowerCase());r.unshift(q);r=r.slice(0,10);
 try{localStorage.setItem(vsRecentKey(),JSON.stringify(r))}catch(e){}}
const vsClean=q=>String(q||'').trim().replace(/^[@#]+/,'').trim();
const vsLike=q=>q.replace(/[%_\\]/g,'\\$&');
function vsTagsOf(v){
 const raw=((v.hashtags||'')+' '+((v.caption||'').match(/#[\w\u0600-\u06FF]+/g)||[]).join(' '));
 return [...new Set(raw.split(/\s+/).map(t=>t.replace(/^#+/,'').trim()).filter(Boolean))];}
function vsTagStats(vids){
 const m=new Map();
 (vids||[]).forEach(v=>vsTagsOf(v).forEach(t=>{
  const k=t.toLowerCase(),e=m.get(k)||{tag:t,videos:0,views:0};
  e.videos++;e.views+=(+v.views||0);m.set(k,e)}));
 return [...m.values()].sort((a,b)=>b.videos-a.videos||b.views-a.views);}
async function vsFetchTrend(){
 if(vsTrend&&Date.now()-vsTrendAt<60000)return vsTrend;
 try{
  const{data}=await sb.from('videos').select('hashtags,caption,views,audience,user_id')
   .order('created_at',{ascending:false}).limit(200);
  vsTrend=vsTagStats((data||[]).filter(v=>canSeeVideo(v)&&!blocks.includes(v.user_id)));vsTrendAt=Date.now();
 }catch(e){vsTrend=vsTagStats(feedVideos)}
 return vsTrend;}
function vsMerge(vids,likes,comments){
 (vids||[]).forEach(v=>{const i=feedVideos.findIndex(x=>x.id===v.id);
  if(i<0)feedVideos.push(v);else feedVideos[i]={...feedVideos[i],...v}});
 (likes||[]).forEach(l=>{if(!feedLikes.some(x=>x.video_id===l.video_id&&x.user_id===l.user_id))feedLikes.push(l)});
 (comments||[]).forEach(c=>{if(!feedComments.some(x=>x.id===c.id))feedComments.push(c)});}
async function vsFetch(q){
 const clean=vsClean(q),isTag=q.trim().startsWith('#');
 const like='%'+vsLike(clean.replace(/[,()]/g,' '))+'%';
 let users=[];
 try{
  const{data}=await sb.from('profiles').select('*')
   .or(`name.ilike.${like},username.ilike.${like}`).limit(30);
  users=(data||[]).filter(p=>!blocks.includes(p.id));
  users.forEach(p=>profiles[p.id]={...(profiles[p.id]||{}),...p});
 }catch(e){
  users=Object.values(profiles).filter(p=>!blocks.includes(p.id)&&
   ((p.name||'')+' '+(p.username||'')).toLowerCase().includes(clean.toLowerCase()));}
 let vids=[];
 try{
  let query=sb.from('videos').select('*').or(`caption.ilike.${like},hashtags.ilike.${like}`)
   .order('created_at',{ascending:false}).limit(60);
  const{data}=await query;vids=data||[];
  const uids=users.map(u=>u.id).filter(id=>id!==me.id);
  if(uids.length&&!isTag){
   const{data:uv}=await sb.from('videos').select('*').in('user_id',uids)
    .order('created_at',{ascending:false}).limit(40);
   (uv||[]).forEach(v=>{if(!vids.some(x=>x.id===v.id))vids.push(v)});}
 }catch(e){vids=feedVideos.filter(v=>((v.caption||'')+' '+(v.hashtags||''))
   .toLowerCase().includes(clean.toLowerCase()))}
 vids=vids.filter(v=>!blocks.includes(v.user_id)&&canSeeVideo(v));
 if(isTag)vids=vids.filter(v=>vsTagsOf(v).some(t=>t.toLowerCase()===clean.toLowerCase()));
 const ids=vids.map(v=>v.id);
 let likes=[],comments=[],foll={};
 try{
  const[l,c,f]=await Promise.all([
   ids.length?sb.from('video_likes').select('*').in('video_id',ids):{data:[]},
   ids.length?sb.from('video_comments').select('*').in('video_id',ids)
     .order('created_at',{ascending:true}):{data:[]},
   users.length?sb.from('follows').select('following_id')
     .in('following_id',users.map(u=>u.id)):{data:[]}]);
  likes=l.data||[];comments=c.data||[];
  (f.data||[]).forEach(x=>foll[x.following_id]=(foll[x.following_id]||0)+1);
 }catch(e){}
 vsMerge(vids,likes,comments);
 const likeN=id=>feedLikes.filter(x=>x.video_id===id).length;
 vids.sort((a,b)=>{
  const sc=v=>{let s=(+v.views||0)+likeN(v.id)*10;
   if(vsTagsOf(v).some(t=>t.toLowerCase()===clean.toLowerCase()))s+=1e7;
   if((v.caption||'').toLowerCase().includes(clean.toLowerCase()))s+=1e5;
   return s};
  return sc(b)-sc(a)});
 users.sort((a,b)=>{
  const ex=p=>(p.username||'').toLowerCase()===clean.toLowerCase()?1:0;
  return ex(b)-ex(a)||(foll[b.id]||0)-(foll[a.id]||0)});
 const tags=vsTagStats(vids).filter(t=>t.tag.toLowerCase().includes(clean.toLowerCase()));
 const lc=clean.toLowerCase();
 const sgroups=groups.filter(g=>((g.name||'')+' '+(g.description||'')).toLowerCase().includes(lc)).slice(0,20);
 const srooms=[{id:cityRoomId(me.city),title:normCity(me.city)+' Room',kind:'city'},
   {id:'pakistan',title:'Pakistan Room',kind:'country'},
   {id:'world',title:'World Room',kind:'world'},
   ...Object.values(roomMeta).map(r=>({id:r.id,title:r.title||r.id,kind:r.kind||'city'}))]
  .filter((r,i,a)=>a.findIndex(x=>x.id===r.id)===i)
  .filter(r=>(r.title||'').toLowerCase().includes(lc)).slice(0,20);
 const cityMap={};
 Object.values(profiles).forEach(pr=>{const c=normCity(pr.city||'');
  if(c&&c.toLowerCase().includes(lc))cityMap[c]=(cityMap[c]||0)+1});
 const scities=Object.entries(cityMap).sort((a,b)=>b[1]-a[1]).slice(0,20)
  .map(([name,n])=>({name,n}));
 return{videos:vids,users,tags,foll,groups:sgroups,rooms:srooms,cities:scities};}
function vsGrid(vids){
 if(!vids.length)return `<div class="vsempty"><div class="vsemptyic"></div>
  <b>Koi video nahi mili</b><p>Dusra lafz likh kar dekho, ya trending hashtag dabao.</p></div>`;
 return `<div class="vsgrid">${vids.map(v=>{const p=profiles[v.user_id]||{};
  return `<button class="vscell" data-vsvid="${v.id}">
   ${v.cover_url?`<img src="${esc(v.cover_url)}" alt="" loading="lazy">`
    :`<video src="${esc((v.video_url||'').split('#')[0])}#t=${((parseFloat(new URLSearchParams((v.video_url||'').split('#')[1]||'').get('s'))||0)+0.1).toFixed(1)}" muted playsinline preload="metadata"></video>`}
   <span class="vscellgrad"></span>
   ${capOf(v)?`<span class="vscap">${esc(capOf(v))}</span>`:''}
   <span class="vscellmeta"><span>▶ ${fmtN(v.views||0)}</span>
    <span class="vscelllike">${heartSvg(true)} ${fmtN(vLikes(v.id).length)}</span></span>
   <span class="vscelluser">@${esc(p.username||'user')}</span>
  </button>`}).join('')}</div>`;}
function vsUserRows(users,foll){
 if(!users.length)return `<div class="vsempty"><div class="vsemptyic"></div>
  <b>Koi banda nahi mila</b><p>Naam ya @username theek likh kar dekho.</p></div>`;
 return users.map(p=>{const on=myFollows.includes(p.id);
  return `<div class="vsuser">
   <button class="vsusermain" data-vsuser="${p.id}">${av(p)}
    <span class="grow"><b>${esc(p.name||'')}${isAdminP(p)?' ':''}</b>
     <small>@${esc(p.username||'')} · ${fmtN((foll||{})[p.id]||0)} followers</small>
     ${aboutOf(p)?`<small class="vsbio">${richText(aboutOf(p))}</small>`:''}</span></button>
   ${p.id===me.id?'<span class="vsmine">Tum</span>'
    :`<button class="cpfollow sm${on?' on':''}" data-followbtn="${p.id}">${on?'Following':'Follow'}</button>`}
  </div>`}).join('');}
function vsTagRows(tags,rank){
 if(!tags.length)return `<div class="vsempty"><div class="vsemptyic">#</div>
  <b>Abhi koi hashtag nahi hai</b><p>Video lagate waqt caption mein #hashtag likho, woh yahan aayega.</p></div>`;
 return tags.map((t,i)=>`<button class="vstagrow" data-vstag="${esc(t.tag)}">
   ${rank?`<span class="vsrank${i<3?' hot':''}">${i+1}</span>`:''}
   <span class="vshash">#</span>
   <span class="grow"><b>#${esc(t.tag)}</b>
    <small>${fmtN(t.videos)} video${t.videos===1?'':'s'} · ▶ ${fmtN(t.views)} views</small></span>
   ${i<3&&rank?'<span class="vsfire"></span>':''}
  </button>`).join('');}
function openVideoSearch(initialQ,submitNow){
 pauseFeedForOverlay();closeQuickReact();
 document.querySelector('.vsearch')?.remove();
 vsMode='home';vsTab='videos';vsQ=initialQ||'';vsRes=null;
 const ov=document.createElement('div');ov.className='vsearch';
 ov.innerHTML=`<div class="vshead">
   <button class="vsback" id="vsBack" aria-label="Wapas">${ic('back',24)}</button>
   <div class="vspill">${ic('search',19)}
    <input id="vsIn" placeholder="Search people, videos, #hashtags, groups, cities" value="${esc(vsQ)}"
     autocomplete="off" autocapitalize="none" enterkeyhint="search">
    <button id="vsClear" aria-label="Saaf karo" style="display:${vsQ?'grid':'none'}">×</button></div>
   <button class="vsgo" id="vsGo">Search</button></div>
  <div class="vsbody" id="vsBody"></div>`;
 document.body.append(ov);
 const inp=ov.querySelector('#vsIn'),body=ov.querySelector('#vsBody');
 const close=()=>{ov.remove();maybeResumeFeed()};
 ov.querySelector('#vsBack').onclick=close;
 const wire=()=>{
  body.querySelectorAll('[data-vsvid]').forEach(b=>b.onclick=()=>{
   ov.remove();tab='videos';view=null;feedMode='foryou';feedQ='';
   feedFocusId=b.dataset.vsvid;feedLoaded=true;renderVideos()});
  body.querySelectorAll('[data-vsuser]').forEach(b=>b.onclick=()=>openCreatorProfile(b.dataset.vsuser));
  body.querySelectorAll('[data-followbtn]').forEach(b=>b.onclick=()=>toggleFollow(b.dataset.followbtn));
  body.querySelectorAll('[data-vstag]').forEach(b=>b.onclick=()=>submit('#'+b.dataset.vstag));
  body.querySelectorAll('[data-vsrecent]').forEach(b=>b.onclick=()=>submit(b.dataset.vsrecent));
  body.querySelectorAll('[data-vsrdel]').forEach(b=>b.onclick=e=>{e.stopPropagation();
   const r=vsRecent().filter(x=>x!==b.dataset.vsrdel);
   try{localStorage.setItem(vsRecentKey(),JSON.stringify(r))}catch(err){}
   renderHome()});
  const ca=body.querySelector('#vsClearAll');
  if(ca)ca.onclick=()=>{try{localStorage.removeItem(vsRecentKey())}catch(e){}renderHome()};
  body.querySelectorAll('[data-vstab]').forEach(b=>b.onclick=()=>{vsTab=b.dataset.vstab;renderResults()});
  body.querySelectorAll('[data-vssug]').forEach(b=>b.onclick=()=>submit(b.dataset.vssug));
  body.querySelectorAll('[data-vsgroup]').forEach(b=>b.onclick=async()=>{
   const g=groups.find(x=>x.id===b.dataset.vsgroup);if(!g)return;
   if(!myGroups.includes(g.id)){
    const{error}=await sb.from('group_members').insert({group_id:g.id,user_id:me.id});
    if(error)return toast(gs2T('Could not join this group.','Group join nahi hua.'));
    myGroups.push(g.id);
    (groupMembers[g.id]??=[]).push({group_id:g.id,user_id:me.id});
    toast(gs2T('Joined group','Group join ho gaya'));
   }
   ov.remove();tab='rooms';view={kind:'group',id:g.id,title:g.name};renderView()});
  body.querySelectorAll('[data-vsroom]').forEach(b=>b.onclick=()=>{
   ov.remove();tab='rooms';view={kind:'room',id:b.dataset.vsroom,title:b.dataset.vstitle};renderView()});
  body.querySelectorAll('[data-vscity]').forEach(b=>b.onclick=()=>{
   ov.remove();tab='rooms';
   view={kind:'room',id:cityRoomId(b.dataset.vscity),title:normCity(b.dataset.vscity)+' Room'};
   renderView()});
 };
 const renderHome=()=>{
  vsMode='home';
  const rec=vsRecent();
  const trend=vsTrend||vsTagStats(feedVideos.filter(v=>canSeeVideo(v)));
  const discover=[...feedVideos]
   .filter(v=>v.audience!=='onlyme'||v.user_id===me.id)
   .sort((a,b)=>((+b.views||0)+vLikes(b.id).length*10)-((+a.views||0)+vLikes(a.id).length*10))
   .slice(0,12);
  body.innerHTML=`
   ${rec.length?`<div class="vssec"><b> Recent searches</b>
     <button id="vsClearAll">Sab saaf karo</button></div>
    <div class="vsrecents">${rec.map(r=>`<span class="vsrecent">
      <button data-vsrecent="${esc(r)}">${esc(r)}</button>
      <button data-vsrdel="${esc(r)}" aria-label="Hatao">×</button></span>`).join('')}</div>`:''}
   <div class="vssec"><b> Trending hashtags</b></div>
   ${trend.length?vsTagRows(trend.slice(0,10),true)
    :`<div class="vsempty sm"><b>Abhi trending nahi hai</b>
      <p>Pehli video #hashtag ke saath lagao, woh yahan chamkegi </p></div>`}
   ${discover.length?`<div class="vssec"><b> Mazay ki videos</b></div>${vsGrid(discover)}`:''}`;
  wire();
  vsFetchTrend().then(t=>{if(document.contains(ov)&&vsMode==='home'&&
    JSON.stringify(t)!==JSON.stringify(trend))renderHome()});
 };
 const renderSuggest=()=>{
  vsMode='suggest';
  const q=vsQ.trim(),clean=vsClean(q).toLowerCase();
  if(!clean)return renderHome();
  const users=Object.values(profiles)
   .filter(p=>!blocks.includes(p.id)&&
    ((p.name||'')+' '+(p.username||'')).toLowerCase().includes(clean)).slice(0,5);
  const tags=(vsTrend||vsTagStats(feedVideos))
   .filter(t=>t.tag.toLowerCase().includes(clean)).slice(0,5);
  const caps=[...new Set(feedVideos.map(v=>(v.caption||'').trim()).filter(Boolean))]
   .filter(c=>c.toLowerCase().includes(clean)).slice(0,4);
  body.innerHTML=`
   <button class="vssug main" data-vssug="${esc(q)}">${ic('search',19)}
    <span class="grow"><b>${esc(q)}</b></span><span class="vsarrow">↗</span></button>
   ${users.map(p=>`<div class="vsuser sug">
     <button class="vsusermain" data-vsuser="${p.id}">${av(p)}
      <span class="grow"><b>${esc(p.name||'')}${isAdminP(p)?' ':''}</b>
       <small>@${esc(p.username||'')}</small></span></button>
     ${p.id===me.id?'':`<button class="cpfollow sm${myFollows.includes(p.id)?' on':''}"
       data-followbtn="${p.id}">${myFollows.includes(p.id)?'Following':'Follow'}</button>`}
    </div>`).join('')}
   ${tags.map(t=>`<button class="vssug" data-vssug="#${esc(t.tag)}">
     <span class="vshash sm">#</span><span class="grow"><b>#${esc(t.tag)}</b>
     <small>${fmtN(t.videos)} videos</small></span><span class="vsarrow">↗</span></button>`).join('')}
   ${caps.map(c=>`<button class="vssug" data-vssug="${esc(c)}">${ic('search',18)}
     <span class="grow vsone">${esc(c)}</span><span class="vsarrow">↗</span></button>`).join('')}`;
  wire();
 };
 const renderResults=()=>{
  vsMode='results';
  if(!vsRes){body.innerHTML=`<div class="vstabs">
     ${[['videos','Videos'],['users','Users'],['tags','Hashtags']]
       .map(([k,l])=>`<button class="${vsTab===k?'on':''}" data-vstab="${k}">${l}</button>`).join('')}
    </div><div class="vsgrid">${'<div class="vsskel"></div>'.repeat(9)}</div>`;
   wire();return}
  const{videos,users,tags,foll}=vsRes;
  const sgroups=vsRes.groups||[],srooms=vsRes.rooms||[],scities=vsRes.cities||[];
  const moreN=sgroups.length+srooms.length+scities.length;
  body.innerHTML=`<div class="vstabs">
    <button class="${vsTab==='videos'?'on':''}" data-vstab="videos">Videos <small>${fmtN(videos.length)}</small></button>
    <button class="${vsTab==='users'?'on':''}" data-vstab="users">Users <small>${fmtN(users.length)}</small></button>
    <button class="${vsTab==='tags'?'on':''}" data-vstab="tags">Hashtags <small>${fmtN(tags.length)}</small></button>
    <button class="${vsTab==='more'?'on':''}" data-vstab="more">Groups & Rooms <small>${fmtN(moreN)}</small></button>
   </div>
   ${vsTab==='videos'?vsGrid(videos)
     :vsTab==='users'?`<div class="vslist">${vsUserRows(users,foll)}</div>`
     :vsTab==='tags'?`<div class="vslist">${vsTagRows(tags,false)}</div>`
     :`<div class="vslist">
       ${sgroups.length?`<div class="secttl">Groups</div>`+sgroups.map(g=>`
        <button class="vsuser" data-vsgroup="${g.id}">${gav(g)}
         <span class="grow"><b>${esc(g.name||'')}</b>
         <small>${(groupMembers[g.id]||[]).length} members${myGroups.includes(g.id)?' · Joined':''}</small></span></button>`).join(''):''}
       ${srooms.length?`<div class="secttl">Rooms</div>`+srooms.map(r=>`
        <button class="vsuser" data-vsroom="${esc(r.id)}" data-vstitle="${esc(r.title)}">
         <span class="av grp">🏙️</span>
         <span class="grow"><b>${esc(r.title)}</b><small>Room</small></span></button>`).join(''):''}
       ${scities.length?`<div class="secttl">Cities</div>`+scities.map(c=>`
        <button class="vsuser" data-vscity="${esc(c.name)}">
         <span class="av grp">📍</span>
         <span class="grow"><b>${esc(c.name)}</b>
         <small>${c.n} ${c.n===1?'person':'people'} on GupShup</small></span></button>`).join(''):''}
       ${moreN?'':'<div class="vsempty"><b>Nothing found</b><p>Try a group, room or city name.</p></div>'}
      </div>`}`;
  wire();
 };
 async function submit(q){
  q=String(q||'').trim();if(!q)return;
  vsQ=q;inp.value=q;ov.querySelector('#vsClear').style.display='grid';
  vsSaveRecent(q);vsRes=null;
  if(q.startsWith('#'))vsTab='videos';
  renderResults();inp.blur();
  const seq=++vsSeq;
  const res=await vsFetch(q);
  if(seq!==vsSeq||!document.contains(ov))return;
  vsRes=res;renderResults();
 }
 ov.querySelector('#vsGo').onclick=()=>submit(inp.value);
 inp.onkeydown=e=>{if(e.key==='Enter')submit(inp.value)};
 ov.querySelector('#vsClear').onclick=()=>{vsQ='';inp.value='';vsRes=null;
  ov.querySelector('#vsClear').style.display='none';renderHome();inp.focus()};
 inp.oninput=()=>{
  vsQ=inp.value;vsSeq++;
  ov.querySelector('#vsClear').style.display=vsQ?'grid':'none';
  if(!vsQ.trim()){renderHome();return}
  renderSuggest();
  clearTimeout(vsDeb);
  const q=vsQ;
  vsDeb=setTimeout(async()=>{
   const clean=vsClean(q);if(clean.length<2)return;
   try{
    const{data}=await sb.from('profiles').select('*')
     .or(`name.ilike.%${vsLike(clean.replace(/[,()]/g,' '))}%,username.ilike.%${vsLike(clean.replace(/[,()]/g,' '))}%`).limit(8);
    (data||[]).forEach(p=>{if(!blocks.includes(p.id))profiles[p.id]={...(profiles[p.id]||{}),...p}});
    if(document.contains(ov)&&vsMode==='suggest'&&inp.value===q)renderSuggest();
   }catch(e){}
   vsFetchTrend().then(()=>{if(document.contains(ov)&&vsMode==='suggest'&&inp.value===q)renderSuggest()});
  },280);
 };
 if(submitNow&&vsQ)submit(vsQ);
 else{renderHome();setTimeout(()=>inp.focus(),90)}
}

function renderVideos(){
 if(!feedLoaded){
  if(hydrateFeedCache()){feedLoaded=true;
   loadFeed().then(()=>{if(tab==='videos'&&!view&&!document.querySelector('.modal,.cprofile,.upflow,.vsearch')
     &&($('#feedScroll')?.scrollTop||0)<50)renderVideos()});}
  else{shell(`<div class="feedwrap"><div class="feedskel"></div></div>`);
   const h=document.querySelector('.whead');if(h)h.style.display='none';
   loadFeed().then(()=>{if(tab==='videos'&&!view)renderVideos()});return}}
 if(Date.now()-feedFreshAt>20000){feedFreshAt=Date.now();
  loadFeed().then(()=>{if(tab==='videos'&&!view&&!document.querySelector('.modal,.cprofile,.upflow,.vsearch')
    &&($('#feedScroll')?.scrollTop||0)<50)renderVideos()});}
 const list=feedList();
 const slide=(v,vi)=>{const p=profiles[v.user_id]||{name:'User',username:''};
  const liked=iLikedVideo(v.id),following=myFollows.includes(v.user_id),mine=v.user_id===me.id;
  const vm=vMeta(v),vcap=capOf(v);
  const tags=(v.hashtags||'').split(/\s+/).filter(Boolean)
   .map(t=>`<button class="vtag" data-tag="${esc(t.replace(/^#/,''))}">#${esc(t.replace(/^#/,''))}</button>`).join(' ');
  const _h=(v.video_url||'').split('#')[1]||'',_q=new URLSearchParams(_h);
  const _ts=parseFloat(_q.get('s'))||0,_te=parseFloat(_q.get('e'))||0;
  return `<section class="vslide" data-vid="${v.id}">
   <video src="${esc((v.video_url||'').split('#')[0])}" data-ts="${_ts}" data-te="${_te}" data-speed="${vm.speed||1}"${v.cover_url?' poster="'+esc(v.cover_url)+'"':''}${vm.filter?' style="filter:'+vidFilterCss(vm.filter)+'"':''} loop playsinline preload="${vi<3?'auto':'metadata'}" disablepictureinpicture></video>
   ${vm.ovText?`<div class="vovtext">${esc(vm.ovText)}</div>`:''}${vm.ovSticker?`<div class="vovstk">${esc(vm.ovSticker)}</div>`:''}
   <div class="vgrad"></div><div id="heartFly" class="vheartfly"></div>
   ${(()=>{const r=repostOf(v);return r&&r.user_id!==v.user_id?`<div class="vrepost">${esc(profiles[r.user_id]?.name||'Dost')} ne repost kiya</div>`:''})()}
   <div class="vplayic" style="display:none">▶</div>
   <div class="vrail">
    <div class="vavwrap"><button class="vav" data-vuser="${v.user_id}">${av(p)}</button>
     ${mine?'':`<button class="vfollow ${following?'on':''}" data-vfollow="${v.user_id}" aria-label="Follow">${following?'✓':'+'}</button>`}</div>
    <button class="vact ${liked?'liked':''}" data-vlike="${v.id}" aria-label="Like"><span class="vic">${heartSvg(liked)}</span><small data-likecount="${v.id}">${fmtN(vLikes(v.id).length)}</small></button>
    <button class="vact" data-vcomment="${v.id}" aria-label="Comments"><span class="vic">${cmtSvg}</span><small data-commentcount="${v.id}">${fmtN(vComments(v.id).length)}</small></button>
    <button class="vact ${iSavedVideo(v.id)?'saved':''}" data-vsave="${v.id}" aria-label="Save"><span class="vic">${bookmarkSvg(iSavedVideo(v.id))}</span><small data-savecount="${v.id}">${fmtN(vSaves(v.id).length)}</small></button>
    ${mine||vm.reuse===false?'':`<button class="vact ${iRepostedVideo(v.id)?'saved':''}" data-vrepost="${v.id}" aria-label="Repost"><span class="vic">${ic('repost',30)}</span><small data-repostcount="${v.id}">${fmtN(feedReposts.filter(x=>x.video_id===v.id).length)}</small></button>`}
    <button class="vact" data-vshare="${v.id}" aria-label="Share"><span class="vic">${shareSvg}</span><small data-sharecount="${v.id}">${fmtN(vShares(v.id).length)}</small></button>
    ${mine||iAmAdmin()?`<button class="vact" data-vdel="${v.id}"><span class="vic"></span><small>Delete</small></button>`:''}
    <div class="vdisc">${av(p)}</div>
   </div>
   <div class="vmeta">
    <button class="vuser" data-vuser="${v.user_id}">@${esc(p.username||'user')}${isAdminP(p)?' ':''}</button>
    ${vcap?`<div class="vcap">${richText(vcap)}</div>`:''}
    ${tags?`<div class="vtags">${tags}</div>`:''}
    ${vm.location?`<div class="vloc">${esc(vm.location)}</div>`:''}
    ${vm.link?`<div class="vlink">${richText(vm.link)}</div>`:''}
    ${(vm.disclosure||vm.adult)?`<div class="vlabels">${vm.disclosure==='ai'?'<span>AI-generated</span>':vm.disclosure==='paid'?'<span>Paid promotion</span>':''}${vm.adult?'<span>18+</span>':''}</div>`:''}
    <div class="vmusic"> ${esc(p.name||'')} · asal awaaz${vm.language?' · '+esc(vidLangName(vm.language)):''} · ${agoRoman(v.created_at)}</div>
   </div></section>`};
 const empty=`<div class="feedempty">
   <div class="fe-ic"></div>
   <h3>${feedMode==='following'?'Abhi kisi ko follow nahi kiya':'Abhi koi video nahi hai'}</h3>
   <p>${feedMode==='following'?'For You mein video dekho aur pasand aaye to + daba kar follow kar lo.':'Pehli video tum lagao! Upar + dabao, gallery se video chuno.'}</p>
   <button class="btn" id="feedUp" style="max-width:260px;margin:16px auto 0">+ Video Lagao</button>
   <button class="btn ghost" id="feedRoom" style="max-width:260px;margin:10px auto 0">Apne sheher ke room mein jao</button>
   <button class="btn ghost" id="feedInvite" style="max-width:260px;margin:10px auto 0">Dost ko bulao</button>
   ${feedQ?`<button class="btn ghost" id="feedClearQ" style="max-width:260px;margin:10px auto 0">Search saaf karo: ${esc(feedQ)}</button>`:''}
  </div>`;
 shell(`<div class="feedwrap">
  <div class="feedtop">
   <button class="ftab ${feedMode==='following'?'on':''}" data-fmode="following">Following</button>
   <button class="ftab ${feedMode==='foryou'?'on':''}" data-fmode="foryou">For You</button>
   <span class="feedacts">
   <button class="fsearch" id="feedBell" aria-label="Activity">${ic('bell',22)}<span class="badge feedbadge" data-actbadge style="display:none"></span></button>
   <button class="fsearch" id="feedSearch" aria-label="Search">${ic('search',22)}</button>
   <button class="fupload" id="feedUpload" aria-label="Upload video">${ic('plus',24)}</button>
   </span>
  </div>
  <div class="feedscroll" id="feedScroll">${list.length?list.map((v,i)=>slide(v,i)).join(''):empty}</div>
 </div>`);
 const h=document.querySelector('.whead');if(h)h.style.display='none';
 document.querySelectorAll('[data-fmode]').forEach(b=>b.onclick=()=>{
  feedMode=b.dataset.fmode;renderVideos()});
 $('#feedSearch').onclick=()=>openVideoSearch(feedQ||'');
 const fb=$('#feedBell');if(fb)fb.onclick=()=>renderActivity();paintActBadges();
 const fup=$('#feedUpload');if(fup)fup.onclick=pickVideoDirect;
 const fu=$('#feedUp');if(fu)fu.onclick=pickVideoDirect;
 const fr=$('#feedRoom');if(fr)fr.onclick=()=>{tab='rooms';view=null;render()};
 const fi=$('#feedInvite');if(fi)fi.onclick=()=>shareAppInvite();
 const fc=$('#feedClearQ');if(fc)fc.onclick=()=>{feedQ='';renderVideos()};
 document.querySelectorAll('[data-tag]').forEach(b=>b.onclick=()=>openVideoSearch('#'+b.dataset.tag,true));
 document.querySelectorAll('[data-vuser]').forEach(b=>b.onclick=()=>openCreatorProfile(b.dataset.vuser));
 document.querySelectorAll('[data-vlike]').forEach(b=>b.onclick=()=>toggleVideoLike(b.dataset.vlike,b));
 document.querySelectorAll('[data-vcomment]').forEach(wireCommentButton);
 document.querySelectorAll('[data-vshare]').forEach(b=>b.onclick=()=>shareVideo(b.dataset.vshare));
 document.querySelectorAll('[data-vsave]').forEach(b=>b.onclick=()=>toggleVideoSave(b.dataset.vsave));
 document.querySelectorAll('[data-vrepost]').forEach(b=>b.onclick=()=>toggleVideoRepost(b.dataset.vrepost));
 document.querySelectorAll('[data-vfollow]').forEach(b=>b.onclick=()=>toggleFollow(b.dataset.vfollow));
 document.querySelectorAll('[data-vdel]').forEach(b=>b.onclick=()=>deleteFeedVideo(b.dataset.vdel));
 /* ek waqt mein sirf ek video chale, agli peeche tayyar */
 $('#feedScroll')?.addEventListener('scroll',e=>{
  closeQuickReact();
  const sc=e.currentTarget;
  if(sc.scrollHeight-sc.scrollTop-sc.clientHeight<sc.clientHeight*2.5)loadMoreFeed();
 },{passive:true});
 const slides=[...document.querySelectorAll('.vslide')];
 if(feedObs)feedObs.disconnect();
 feedObs=new IntersectionObserver(es=>{
  es.forEach(en=>{const vid=en.target.querySelector('video');if(!vid)return;
   if(en.intersectionRatio>0.5){if(vid.preload!=='auto'){vid.preload='auto';vid.load()}const vidId=en.target.dataset.vid;vid._anT=Date.now();vid._anId=vidId;
    const _pb=settings().chats;
    if(_pb.playbackMute)vid.muted=true;
    if(feedOverlayOpen||feedBgHold||_pb.playbackAuto===false||_pb.dataSaver){if(feedUserPausedId!==vidId)feedResumeVid=vid;vid.pause()}
    else if(feedUserPausedId!==vidId)vid.play().catch(()=>{vid.muted=true;vid.play().catch(()=>{})});
    if(vidId&&!feedViewed.has(vidId)){
     const vv=feedVideos.find(x=>x.id===vidId);
     if(vv&&vv.user_id!==me.id){
      const countView=()=>{if(feedViewed.has(vidId))return;feedViewed.add(vidId);
       vv.views=(+vv.views||0)+1;
       anTrack('video_view_events',{video_id:vidId,viewer_id:me.id});sb.rpc('increment_video_views',{vid:vidId}).then(({error})=>{
        if(error)vv.views=Math.max(0,(+vv.views||1)-1)},()=>{
        vv.views=Math.max(0,(+vv.views||1)-1)})};
      if(!vid.paused&&vid.readyState>=2)countView();
      else vid.addEventListener('playing',countView,{once:true});
     }}
    const nx=slides[slides.indexOf(en.target)+1]?.querySelector('video');
    if(nx&&!settings().chats.dataSaver&&nx.preload!=='auto'){nx.preload='auto';nx.load()}}
   else{vid.pause();
    if(vid._anT&&vid._anId){const sec=(Date.now()-vid._anT)/1000;vid._anT=0;
     const vv2=feedVideos.find(x=>x.id===vid._anId);
     if(vv2&&vv2.user_id!==me.id)recordFeedWatch(vid._anId,sec,vid.duration||0);
     if(sec>=1&&vv2&&vv2.user_id!==me.id)
      anTrack('video_watch_events',{video_id:vid._anId,viewer_id:me.id,seconds:Math.round(sec*10)/10})}}});
 },{root:$('#feedScroll'),threshold:[0.5]});
 if(feedFocusId){const t=document.querySelector(`.vslide[data-vid="${feedFocusId}"]`);
  if(t)requestAnimationFrame(()=>t.scrollIntoView({behavior:'instant',block:'start'}));feedFocusId=null}
 slides.forEach(s=>{feedObs.observe(s);const _vv=s.querySelector('video');_vv.addEventListener('error',()=>{if(_vv.dataset.retried)return;_vv.dataset.retried='1';setTimeout(()=>{try{_vv.load()}catch(e){}},800)});
  const vid=s.querySelector('video');let lastTap=0;
  const ts=parseFloat(vid.dataset.ts)||0,te=parseFloat(vid.dataset.te)||0;
  vid.playbackRate=parseFloat(vid.dataset.speed)||1;
  if(te>ts){vid.loop=false;
   vid.addEventListener('loadedmetadata',()=>{try{vid.currentTime=ts}catch(e){}});
   vid.addEventListener('timeupdate',()=>{
    if(vid.currentTime>=te){try{vid.currentTime=ts}catch(e){}vid.play().catch(()=>{})}});
   vid.addEventListener('play',()=>{
    if(vid.currentTime<ts||vid.currentTime>=te)try{vid.currentTime=ts}catch(e){}})}
  let tapTimer=null,lpTimer=null;
  s.addEventListener('pointerdown',e=>{
   if(e.target.closest('button,.vrail,.vmeta'))return;
   lpTimer=setTimeout(()=>{if(navigator.vibrate)navigator.vibrate(30);videoLongPressMenu(s.dataset.vid,s)},550)});
  ['pointerup','pointercancel','pointermove'].forEach(ev=>s.addEventListener(ev,()=>clearTimeout(lpTimer),{passive:true}));
  s.addEventListener('contextmenu',e=>{e.preventDefault();videoLongPressMenu(s.dataset.vid,s)});
  vid.onclick=()=>{const now=Date.now();
   if(now-lastTap<300){ /* double tap = like, dil ude; pause wala timer band */
    clearTimeout(tapTimer);lastTap=0;
    if(!iLikedVideo(s.dataset.vid))toggleVideoLike(s.dataset.vid,s.querySelector('[data-vlike]'),{burst:false});
    heartBurst(s,true);return}
   lastTap=now;
   clearTimeout(tapTimer);
   tapTimer=setTimeout(()=>{if(Date.now()-lastTap>=290){
    const ic2=s.querySelector('.vplayic');
    if(vid.paused){feedUserPausedId=null;vid.muted=false;vid.play().catch(()=>{});ic2.style.display='none'}
    else{feedUserPausedId=s.dataset.vid;if(feedResumeVid===vid)feedResumeVid=null;vid.pause();ic2.style.display='grid'}}},300)};
 });
}

/* v114: TikTok jaisa video long-press menu — har option asal kaam karta hai */
function videoLongPressMenu(id,slide){
 const v=feedVideos.find(x=>x.id===id);if(!v)return;
 const mine=v.user_id===me.id;
 const vid=slide?slide.querySelector('video'):null;
 const speeds=[0.5,1,1.5,2];
 sheet(`<h3>Video options</h3>
  <button class="setrow" id="vlSave"><span class="grow"><div class="t">${iSavedVideo(id)?'Remove from Saved':'Save video'}</div></span></button>
  <button class="setrow" id="vlCopy"><span class="grow"><div class="t">Copy link</div></span></button>
  <button class="setrow" id="vlShare"><span class="grow"><div class="t">Share</div></span></button>
  <div class="setrow" style="cursor:default"><span class="grow"><div class="t">Playback speed</div></span>
   <span class="vlspeeds">${speeds.map(x=>`<button data-vlspeed="${x}" class="${vid&&vid.playbackRate===x?'on':''}">${x}x</button>`).join('')}</span></div>
  ${mine?'':`<button class="setrow" id="vlNotInt"><span class="grow"><div class="t">Not interested</div><div class="d">Hide this video from your feed</div></span></button>
  <button class="setrow" id="vlReport"><span class="grow"><div class="t">Report video</div></span></button>`}
  ${mine?`<button class="setrow" id="vlDel"><span class="grow"><div class="t" style="color:#ff5c5c">Delete video</div></span></button>`:''}`,()=>{
  $('#vlSave').onclick=()=>{closeSheet();toggleVideoSave(id);maybeResumeFeed()};
  $('#vlCopy').onclick=async()=>{closeSheet();try{await navigator.clipboard.writeText(location.origin+location.pathname+'?video='+encodeURIComponent(id));toast('Link copied')}catch(e){toast('Copy nahi hua')}maybeResumeFeed()};
  $('#vlShare').onclick=()=>{closeSheet();shareVideo(id)};
  document.querySelectorAll('[data-vlspeed]').forEach(b=>b.onclick=()=>{
   if(vid)vid.playbackRate=parseFloat(b.dataset.vlspeed);
   document.querySelectorAll('[data-vlspeed]').forEach(x=>x.classList.toggle('on',x===b));
   toast('Speed '+b.dataset.vlspeed+'x')});
  const ni=$('#vlNotInt');if(ni)ni.onclick=()=>{closeSheet();
   const arr=lsGet('notInterested',[]);if(!arr.includes(id))arr.push(id);lsSet('notInterested',arr.slice(-300));
   const _nv=feedVideos.find(x=>x.id===id);
   if(_nv){const nc=lsGet('niCreators',[]);
    if(!nc.includes(_nv.user_id))nc.push(_nv.user_id);
    lsSet('niCreators',nc.slice(-100));
    const nt=lsGet('niTags',[]);
    vsTagsOf(_nv).forEach(t=>{const k=t.toLowerCase();
     if(!nt.includes(k))nt.push(k)});
    lsSet('niTags',nt.slice(-100))}
   toast('Video hidden from your feed');renderVideos()};
  const rp=$('#vlReport');if(rp)rp.onclick=async()=>{closeSheet();
   const{error}=await sb.from('reports').insert({reporter:me.id,reported:v.user_id,reason:'Video report: '+id});
   toast(error?'Report nahi gayi':'Report sent');maybeResumeFeed()};
  const dl=$('#vlDel');if(dl)dl.onclick=()=>{closeSheet();deleteFeedVideo(id)};
 });
}
async function toggleVideoLike(id,btn,opts){
 if(_busyKeys.has('like'+id))return;_busyKeys.add('like'+id);
 try{await toggleVideoLikeInner(id,btn,opts)}finally{_busyKeys.delete('like'+id)}
}
async function toggleVideoLikeInner(id,btn,opts){
 const was=iLikedVideo(id);
 if(was){feedLikes=feedLikes.filter(x=>!(x.video_id===id&&x.user_id===me.id));
  const{error}=await sb.from('video_likes').delete().eq('video_id',id).eq('user_id',me.id);
  if(error){feedLikes.push({video_id:id,user_id:me.id});toast('Like khatam nahi hua')}}
 else{feedLikes.push({video_id:id,user_id:me.id,created_at:new Date().toISOString()});
  /* v74: status jaisi 3 lal dil upar udne wali animation, heart button par bhi */
  if(!opts||opts.burst!==false){const sl=(btn&&btn.closest&&btn.closest('.vslide'))||document.querySelector(`.vslide[data-vid="${id}"]`);if(sl)heartBurst(sl,false)}
  if(navigator.vibrate)navigator.vibrate(25);
  const{error}=await sb.from('video_likes').insert({video_id:id,user_id:me.id});
  if(error){feedLikes=feedLikes.filter(x=>!(x.video_id===id&&x.user_id===me.id));
   toast('Like nahi hua, dobara try karo')}}
 document.querySelectorAll(`[data-likecount="${id}"]`).forEach(e=>e.textContent=fmtN(vLikes(id).length));
 document.querySelectorAll(`[data-vlike="${id}"]`).forEach(e=>{e.classList.toggle('liked',iLikedVideo(id));
  const ic3=e.querySelector('.vic');if(ic3)ic3.innerHTML=heartSvg(iLikedVideo(id))});
}
function paintFollow(uid){
 const on=myFollows.includes(uid);
 document.querySelectorAll(`[data-vfollow="${uid}"]`).forEach(b=>{b.classList.toggle('on',on);b.textContent=on?'✓':'+'});
 document.querySelectorAll(`[data-followbtn="${uid}"]`).forEach(b=>{
  if(b.classList.contains('cpfollow'))b.className='cpfollow'+(b.classList.contains('sm')?' sm':'')+(on?' on':'');
  b.textContent=on?'Following':(myFollowers.includes(uid)?'Follow back':'Follow')});
 document.querySelectorAll(`[data-followersof="${uid}"]`).forEach(e=>{
  const prev=e.dataset.on==='1';
  if(prev!==on){e.dataset.n=Math.max(0,(+e.dataset.n||0)+(on?1:-1));e.dataset.on=on?'1':'0'}
  e.textContent=fmtN(+e.dataset.n||0)});
}
async function toggleFollow(uid){
 if(uid===me.id||_busyKeys.has('follow'+uid))return;_busyKeys.add('follow'+uid);
 try{await toggleFollowInner(uid)}finally{_busyKeys.delete('follow'+uid)}
}
async function toggleFollowInner(uid){
 if(uid===me.id)return;
 const was=myFollows.includes(uid);
 if(was){myFollows=myFollows.filter(x=>x!==uid);paintFollow(uid);
  const{error}=await sb.from('follows').delete().eq('follower_id',me.id).eq('following_id',uid);
  if(error){myFollows.push(uid);paintFollow(uid);return toast('Follow khatam nahi hua')}
  }
 else{myFollows.push(uid);paintFollow(uid);
  /* video dekh kar follow kiya = is creator ki pasand seekh lo */
  try{const aff=lsGet('creatorAffinity',{});
   aff[uid]=Math.min(20,(aff[uid]||0)+5);lsSet('creatorAffinity',aff)}catch(e){}
  const{error}=await sb.from('follows').upsert({follower_id:me.id,following_id:uid},{onConflict:'follower_id,following_id',ignoreDuplicates:true});
  if(error){myFollows=myFollows.filter(x=>x!==uid);paintFollow(uid);return toast('Follow nahi hua, dobara try karo')}funConfetti(28);
  }
 if(feedMode==='following'&&tab==='videos'&&!document.querySelector('.cprofile')&&!document.querySelector('.vsearch'))renderVideos();
}
/* ---------- v51: Creator profile (Videos jaisa) ---------- */
let cpTab='videos';
function cpCacheGet(uid){try{return JSON.parse(localStorage.getItem('gupshup_cp_'+uid)||'null')}catch(e){return null}}
/* v83: profile picture walay layout mein — left naam/@username/counts/bio,
   right bari gol DP (+ gola sirf apne profile par), neeche icon tabs
   (videos / private / saved / liked) aur 3-column video grid. */
function cpStreakHtml(uid){
 const mine=uid===me.id,ur=LANG==='ur';
 if(mine){const best=bestFriendStreak();
  return `<div class="cpstreak"><span class="cpstreakfire">🔥</span><span class="grow"><b>${ur?'Dost streak':'Friend streak'} · ${best} ${ur?'din sab se lambi':'days longest'}</b><small>${ur?'Har dost ke saath roz dono baat karo, aag barhegi. Ek din miss ho to streak toot jayegi.':'Chat with a friend every day — both of you — and the flame grows. Miss a day and it ends.'}</small></span></div>`}
 const st=streakOf(uid),rel=relState(uid);
 const tier=st.count>=100?'💎':st.count>=30?'👑':'🔥';
 const title=st.count?`${tier} ${st.count} ${ur?'din ki streak':'day streak'}${st.atRisk?' ⏳':''}`
  :`🔥 ${ur?'Streak abhi shuru nahi hui':'Streak not started yet'}`;
 const sub=rel!=='friend'?(ur?'Pehle dost banao, phir roz dono chat karo to streak shuru hogi. 7, 30 aur 100 din par khaas sticker khulenge.':'Become friends first, then chat every day — both of you — to start a streak. Special stickers unlock at 7, 30 and 100 days.')
  :st.todayMine&&st.todayTheirs?(ur?'Aaj ki streak pakki ho gayi. Kal phir baat karna, warna toot jayegi.':'Today is done. Chat again tomorrow or it ends.')
  :st.todayMine?(ur?'Tum ne aaj message kar diya, dost ke jawab ka intezar hai.':'You messaged today — waiting for their reply.')
  :st.todayTheirs?(ur?'Dost ne aaj message kiya hai, jawab do to streak pakki hogi.':'They messaged today — reply to lock in the streak.')
  :(ur?'Aaj dono chat karo to streak shuru/barhegi. Ek din miss ho to toot jayegi.':'Both chat today to start/grow the streak. Miss a day and it ends.');
 const btn=rel==='friend'?(ur?'Chat karo':'Chat now'):rel==='sent'?(ur?'Request bheji hai':'Request sent'):rel==='incoming'?(ur?'Request qabool karo':'Accept request'):(ur?'Dost banao':'Add friend');
 return `<div class="cpstreak"><span class="cpstreakfire${st.count?'':' dim'}">${st.count?tier:'🔥'}</span><span class="grow"><b>${title}</b><small>${sub}</small></span><button class="cpstreakbtn" id="cpStreakBtn">${btn}</button></div>`}
async function shareProfileOf(uid){
 const p=profiles[uid];if(!p)return;
 const url=location.origin+location.pathname+'?user='+encodeURIComponent(p.username||'');
 const text=(LANG==='ur'?'GupShup par is bande ko follow karo ':'Follow on GupShup ')+'@'+(p.username||'');
 pauseFeedForOverlay();
 try{if(navigator.share){await navigator.share({title:'GupShup',text,url});maybeResumeFeed();return}}catch(e){maybeResumeFeed();if(e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(text+'\n'+url);toast(LANG==='ur'?'Profile link copy ho gaya':'Profile link copied')}
 catch(e){toast(url)}}
function cpTabsHtml(active,attr,mine=true,uid){
 const likedOk=mine||privOf(profiles[uid]).likedVideos==='sab';
 const t=mine?[['videos','grid','Videos'],['private','lock','Private videos'],
          ['saved','bookmark','Saved videos'],['liked','heart','Liked videos']]
  :likedOk?[['videos','grid','Videos'],['liked','heart','Liked videos']]
  :[['videos','grid','Videos']];
 return `<div class="cptabs">${t.map(([k,i,l])=>
  `<button class="${active===k?'on':''}" ${attr}="${k}" aria-label="${l}">${ic(i,27)}</button>`).join('')}</div>`}
function cpTopHtml(uid,p,o){
 const mine=uid===me.id;
 const priv=privOf(p);
 const cover=priv.coverUrl?`background-image:url('${esc(priv.coverUrl)}')`
  :`background:linear-gradient(140deg,${esc(priv.profileColor||'#00a844')},#06203c 70%)`;
 const hl=statuses.filter(x=>x.user_id===uid&&statusFresh(x));
 const refN=Object.values(profiles).filter(x=>x.settings?.privacy?.referredBy===p.username).length;
 const badge=isAdminP(p)?'👑 Owner':refN>=10?'👑 Inviter':refN>=5?'🏆 Inviter':refN>=1?'🌱 Inviter':'';
 return `<div class="gs2cover" style="${cover}"></div><div class="cpTop">
  <div class="cpLeft" style="display:none"></div><div class="cpLeft">
   <div class="cpname">${esc(p.name||'')}${badge?` <span class="gs2badgechip">${badge}</span>`:''}</div>
   <div class="cpuser">@${esc(p.username||'')}</div>
   <div class="cpstats">
    <button ${o.listAttr}="following"><b>${o.fo}</b><span>Following</span></button>
    <button ${o.listAttr}="followers"><b${o.frAttr||''}>${o.fr}</b><span>Followers</span></button>
    <button data-cplikes="1"><b>${o.likes}</b><span>Likes</span></button>
   </div>
  </div>
  <div class="cpDpWrap"><button class="cpdpbtn" id="cpDp" aria-label="${mine?'Edit profile photo':'View profile photo'}">${av(p,'cpdp')}</button>${mine?`<button class="cpPlus" id="cpPlus" aria-label="Profile edit karo">${ic('plus',22)}</button>`:''}</div>
 </div>
 ${hl.length?`<div class="gs2hl"><button onclick="openStatus('${uid}')"><span class="ringwrap">${av(p)}</span><span>Status</span></button></div>`:''}
 ${aboutOf(p)||o.sub?`<div class="cpBioWrap">${aboutOf(p)?`<div class="cpbio">${richText(aboutOf(p))}</div>`:''}${o.sub?`<div class="cpsub">${o.sub}</div>`:''}</div>`:''}
 <div class="cpactions">${o.actions}</div>${o.extra||''}`}
function cpReqActions(uid){
 return `<button class="cpfollow reqacc" data-cpacc="${uid}">Accept</button>
      <button class="cpmsg reqrej" data-cprej="${uid}">Reject</button>`}
function cpInstantHtml(uid,p){
 const c=cpCacheGet(uid),mine=uid===me.id,isF=myFollows.includes(uid);
 return cpTopHtml(uid,p,{
  fo:c?fmtN(c.fo):'·',fr:c?fmtN(c.fr):'·',likes:c?fmtN(c.likes):'·',
  listAttr:'data-cplist0',
  sub:`${p.city?esc(p.city):''}${!mine&&online(uid)?(p.city?' · ':'')+'<span class="cponline">● Online hai</span>':''}`,
  actions:mine?`<button class="cpfollow on" id="cpEdit">Profile edit karo</button>
           <button class="cpmsg" id="cpShare">Profile share karo</button>`
    :relState(uid)==='incoming'?cpReqActions(uid)
    :`<button class="cpfollow${isF?' on':''}" data-followbtn="${uid}">${isF?'Following':(myFollowers.includes(uid)?'Follow back':'Follow')}</button>
      <button class="cpmsg" id="cpMsg">Chat Karo</button>`,extra:cpStreakHtml(uid)})
 +cpTabsHtml(cpTab,'data-cptab0',mine,uid)
 +`<div id="cpGrid">${cpTab==='videos'&&c&&c.grid?c.grid:'<div class="cpgrid">'+'<div class="vsskel"></div>'.repeat(6)+'</div>'}</div>`}
async function openCreatorProfile(uid,ctx){pauseFeedForOverlay();closeSheet();
 if(uid&&me&&uid!==me.id&&privOf(profiles[uid]).viewers!==false)anTrack('profile_views',{profile_id:uid,viewer_id:me.id});
 const p=profiles[uid];if(!p){maybeResumeFeed();return}
 if(uid!==me.id&&(cpTab==='saved'||cpTab==='private'||(cpTab==='liked'&&(privOf(profiles[uid]).likedVideos||'koi')!=='sab')))cpTab='videos';
 document.querySelector('.cprofile')?.remove();
 const ov=document.createElement('div');ov.className='cprofile';ov.id='cprofile';
 const mine0=uid===me.id;
 ov.innerHTML=`<div class="cphead">
  <button class="cpheadbtn" id="cpBack" aria-label="${mine0?'Profile edit karo':'Wapas'}">${ic(mine0?'compose':'back',27)}</button>
  <span class="cpheadright">
   <button class="cpheadbtn" id="cpAdd" aria-label="${mine0?'Add friends':'Share profile'}">${ic(mine0?'adduser':'share',27)}</button>
   <button class="cpheadbtn" id="cpMenu" aria-label="Menu">${ic('menu',28)}</button>
  </span></div>
  <div class="cpbody" id="cpBody">${cpInstantHtml(uid,p)}</div>`;
 document.body.append(ov);
 const goEdit=()=>{ov.remove();tab='settings';settingsPage('profile')};
 ov.querySelector('#cpBack').onclick=()=>mine0?goEdit():(ov.remove(),ctx?.fromRequests?requestsPage():maybeResumeFeed());
 ov.querySelector('#cpAdd').onclick=()=>{
  if(mine0){ov.remove();addQ='';addFriendsView();return}
  shareProfileOf(uid)};
 ov.querySelector('#cpMenu').onclick=()=>{if(mine0){ov.remove();tab='settings';view=null;render()}
  else profileMenuSheet(uid,ctx,ov)};
 const cpChatAction=async(btn)=>{
  /* v130: cache purani ho sakti hai — server se taza dosti check karo,
     warna dost ko bhi request dobara ja kar error aata tha */
  try{const{data:fresh}=await sb.from('friendships').select('*')
    .or(`and(requester.eq.${me.id},addressee.eq.${uid}),and(requester.eq.${uid},addressee.eq.${me.id})`);
   if(fresh&&fresh.length){allFriendships=allFriendships.filter(f=>!(f.requester===uid||f.addressee===uid)).concat(fresh);
    friends=allFriendships.filter(f=>f.status==='accepted')}}catch(e){}
  const rel=relState(uid),p=profiles[uid];
  if(rel==='friend'){ov.remove();openChat(uid);return}
  if(rel==='sent')return toast(LANG==='ur'?'Friend request pehle se bheji hui hai':'Friend request already sent');
  if(rel==='incoming'){const f=allFriendships.find(x=>x.requester===uid&&x.addressee===me.id&&x.status==='pending');
   if(f)await sb.from('friendships').update({status:'accepted'}).eq('id',f.id);
   await loadAll();ov.remove();toast(LANG==='ur'?'Dost ban gaya':'You are now friends');openChat(uid);return}
  const reqPriv=p?.settings?.privacy?.requests||'sab';
  if(reqPriv==='koi')return toast(LANG==='ur'?'Ye banda friend request nahi leta':'This person does not accept friend requests');
  if(reqPriv==='dost')return toast(LANG==='ur'?'Sirf doston ke liye hai':'Friends only');
  if(btn)btn.disabled=true;
  const old=allFriendships.find(x=>x.requester===me.id&&x.addressee===uid);
  const{error}=old?await sb.from('friendships').update({status:'pending'}).eq('id',old.id)
   :await sb.from('friendships').insert({requester:me.id,addressee:uid});
  if(btn)btn.disabled=false;
  if(error)return toast(LANG==='ur'?'Request nahi gayi, dobara try karo':'Request failed, try again');
  await loadAll();
  const m=ov.querySelector('#cpMsg');if(m)m.textContent=LANG==='ur'?'Request Bheji Hai':'Request sent';
  const sb2=ov.querySelector('#cpStreakBtn');if(sb2)sb2.textContent=LANG==='ur'?'Request bheji hai':'Request sent';
  toast(LANG==='ur'?'Friend request bhej di. Accept kare to chat khulegi':'Friend request sent. Chat opens when they accept')};
 const wireCpExtras=root=>{
  const dp=root.querySelector('#cpDp');
  if(dp)dp.onclick=()=>{if(mine0){ov.remove();tab='settings';settingsPage('profile');return}
   const pp=profiles[uid];
   if(pp?.photo_url&&canSee(pp,'photo'))sheet(`<div class="cpdpbig"><img src="${esc(pp.photo_url)}" alt=""></div><h3 style="text-align:center;margin:12px 0 2px">${esc(pp.name||'')}</h3><div style="text-align:center;opacity:.7">@${esc(pp.username||'')}</div>`);
   else toast(LANG==='ur'?'Is bande ki profile photo nahi hai':'No profile photo')};
  const lk=root.querySelector('[data-cplikes]');
  if(lk)lk.onclick=()=>{const likedOk=mine0||privOf(profiles[uid]).likedVideos==='sab';
   if(likedOk){const t=ov.querySelector('[data-cptab="liked"],[data-cptab0="liked"]');if(t){t.click();return}}
   toast(LANG==='ur'?'Ye kul likes hain jo is ki videos par aaye':'Total likes on their videos')};
  const stb=root.querySelector('#cpStreakBtn');
  if(stb)stb.onclick=()=>cpChatAction(stb)};
 {const b0=ov.querySelector('#cpBody');wireCpExtras(b0);
  const wireReq=root=>{const a=root.querySelector('[data-cpacc]'),r=root.querySelector('[data-cprej]');
   if(a)a.onclick=async()=>{a.disabled=true;
    await sb.from('friendships').update({status:'accepted'}).eq('requester',uid).eq('addressee',me.id);
    await loadAll();ov.remove();ctx?.fromRequests?requestsPage():openChat(uid)};
   if(r)r.onclick=async()=>{r.disabled=true;
    await sb.from('friendships').update({status:'rejected'}).eq('requester',uid).eq('addressee',me.id);
    await loadAll();ov.remove();ctx?.fromRequests?requestsPage():maybeResumeFeed()}};
  wireReq(b0);
  const fb0=b0.querySelector('[data-followbtn]');if(fb0)fb0.onclick=()=>toggleFollow(uid);
  const ed0=b0.querySelector('#cpEdit');
  if(ed0)ed0.onclick=()=>{ov.remove();tab='settings';settingsPage('profile')};
  const sh0=b0.querySelector('#cpShare');
  if(sh0)sh0.onclick=shareProfile;
  const pl0=b0.querySelector('#cpPlus');if(pl0)pl0.onclick=goEdit;
  b0.querySelectorAll('[data-cptab0]').forEach(b=>b.onclick=()=>{cpTab=b.dataset.cptab0;
   b0.querySelectorAll('[data-cptab0]').forEach(x=>x.classList.toggle('on',x===b))});
  b0.querySelectorAll('[data-cplist0]').forEach(b=>b.onclick=()=>openFollowPage(uid,b.dataset.cplist0));
  const ms0=b0.querySelector('#cpMsg');
  if(ms0)ms0.onclick=()=>cpChatAction(ms0);
  const dc0=b0.querySelector('[data-cpdrafts]');if(dc0)dc0.onclick=()=>showDrafts();
  b0.querySelectorAll('[data-cpvid]').forEach(b=>b.onclick=()=>{
   ov.remove();closeSheet();tab='videos';view=null;feedMode='foryou';feedQ='';
   feedFocusId=b.dataset.cpvid;feedLoaded=true;renderVideos()});}
 let following=[],followers=[],vids=[],likes=[],likedVids=[],savedVids=[];
 try{
  const[fg,fr,vd]=await Promise.all([
   sb.from('follows').select('following_id').eq('follower_id',uid),
   sb.from('follows').select('follower_id').eq('following_id',uid),
   sb.from('videos').select('*').eq('user_id',uid).order('created_at',{ascending:false}).limit(60)]);
  following=(fg.data||[]).map(x=>x.following_id);followers=(fr.data||[]).map(x=>x.follower_id);
  vids=(vd.data||[]).filter(v=>!blocks.includes(v.user_id));
  const ids=vids.map(v=>v.id);
  const[lk,my]=await Promise.all([
   ids.length?sb.from('video_likes').select('*').in('video_id',ids):{data:[]},
   sb.from('video_likes').select('video_id').eq('user_id',uid).limit(60)]);
  likes=lk.data||[];
  const myIds=(my.data||[]).map(x=>x.video_id);
  if(myIds.length){const{data}=await sb.from('videos').select('*').in('id',myIds).order('created_at',{ascending:false});
   likedVids=(data||[]).filter(v=>!blocks.includes(v.user_id)&&canSeeVideo(v));
   const lids=likedVids.map(v=>v.id).filter(id=>!ids.includes(id));
   if(lids.length){const{data:ll}=await sb.from('video_likes').select('*').in('video_id',lids);
    likes=likes.concat(ll||[])}}
 }catch(e){}
 /* feed data mein mila do taake tap par wahi video khule */
 [...vids,...likedVids].forEach(v=>{if(!feedVideos.some(x=>x.id===v.id))feedVideos.push(v)});
 likes.forEach(l=>{if(!feedLikes.some(x=>x.video_id===l.video_id&&x.user_id===l.user_id))feedLikes.push(l)});
 const likeCount=id=>likes.filter(x=>x.video_id===id).length;
 let totalLikes=vids.reduce((a,v)=>a+likeCount(v.id),0);
 try{const{count,error}=await sb.from('creator_video_likes')
   .select('video_id',{count:'exact',head:true}).eq('owner_id',uid);
  if(!error&&count!=null)totalLikes=count}catch(e){}
 const mine=uid===me.id,isF=myFollows.includes(uid);
 let foCount=following.length,frCount=followers.length;
 try{const{data:fc,error:fe}=await sb.rpc('follow_counts',{uid});
  const row=Array.isArray(fc)?fc[0]:fc;
  if(!fe&&row){foCount=+row.following_count||0;frCount=+row.followers_count||0}}catch(e){}
 const publicVids=vids.filter(v=>canSeeVideo(v)&&v.audience!=='onlyme');
 const privateVids=mine?vids.filter(v=>v.audience==='onlyme'):[];
 if(mine){try{const{data:sv}=await sb.from('video_saves').select('video_id,created_at')
    .eq('user_id',uid).order('created_at',{ascending:false}).limit(60);
   const sids=(sv||[]).map(x=>x.video_id);
   if(sids.length){const{data:svv}=await sb.from('videos').select('*').in('id',sids)
     ;
    savedVids=sids.map(id=>(svv||[]).find(v=>v.id===id)).filter(Boolean);
    savedVids.forEach(v=>{if(!feedVideos.some(x=>x.id===v.id))feedVideos.push(v)})}
  }catch(e){}}
 const myDrafts=mine?await draftAll():[];
 const draftCell=(mine&&myDrafts.length)?`<button class="cpcell draftcell" data-cpdrafts="1">
    ${myDrafts[0].coverUrl?`<img src="${esc(myDrafts[0].coverUrl)}" alt="">`:'<span class="draftcellimg"></span>'}
    <span class="draftcellshade"></span>
    <span class="draftcelllbl">Drafts</span>
    <span class="draftcelln">${myDrafts.length}</span></button>`:'';
 const tabList=()=>cpTab==='liked'?likedVids:cpTab==='private'?privateVids:cpTab==='saved'?savedVids:publicVids;
 const emptyMsg=()=>cpTab==='liked'?'Abhi koi video like nahi ki'
  :cpTab==='private'?(mine?'Abhi koi private video nahi hai':'Private videos sirf khud ko dikhti hain')
  :cpTab==='saved'?'Abhi koi video save nahi ki':'Abhi koi video nahi lagayi';
 const grid=list=>(list.length||(cpTab==='videos'&&draftCell))?`<div class="cpgrid">${cpTab==='videos'?draftCell:''}${list.map(v=>`
   <button class="cpcell" data-cpvid="${v.id}">
    ${v.cover_url?`<img src="${esc(v.cover_url)}" alt="" loading="lazy">`
     :`<video src="${esc((v.video_url||'').split('#')[0])}#t=${((parseFloat(new URLSearchParams((v.video_url||'').split('#')[1]||'').get('s'))||0)+0.1).toFixed(1)}" muted playsinline preload="metadata"></video>`}
    <span class="cpviews">${ic('playfill',13)} ${fmtN(v.views||0)}</span>
    <span class="cplikes">${heartSvg(true)} ${fmtN(likeCount(v.id))}</span>
   </button>`).join('')}</div>`
  :`<div class="cpempty">${emptyMsg()}</div>`;
 const body=ov.querySelector('#cpBody');if(!body)return;
 body.innerHTML=cpTopHtml(uid,p,{
  fo:fmtN(foCount)+((!mine&&hideFollowingOf(p))?' ':''),
  fr:fmtN(frCount),likes:fmtN(totalLikes),listAttr:'data-cplist',
  frAttr:` data-followersof="${uid}" data-n="${frCount}"`,
  sub:`${p.city?esc(p.city):''}${mine?'':online(uid)?(p.city?' · ':'')+'<span class="cponline">● Online hai</span>':(p.last_seen&&canSee(p,'online'))?(p.city?' · ':'')+'Last seen '+listTime(p.last_seen)+' '+time(p.last_seen):''}`,
  actions:mine?`<button class="cpfollow on" id="cpEdit">Profile edit karo</button>
           <button class="cpmsg" id="cpShare">Profile share karo</button>`
    :relState(uid)==='incoming'?cpReqActions(uid)
    :`<button class="cpfollow${isF?' on':''}" data-followbtn="${uid}">${isF?'Following':(myFollowers.includes(uid)?'Follow back':'Follow')}</button>
      <button class="cpmsg" id="cpMsg">${relState(uid)==='friend'?'Chat Karo':relState(uid)==='sent'?'Request Bheji Hai':'Chat Karo'}</button>`,extra:cpStreakHtml(uid)})
  +cpTabsHtml(cpTab,'data-cptab',mine,uid)
  +`<div id="cpGrid">${grid(tabList())}</div>`;
 try{const gj=grid(publicVids);
  localStorage.setItem('gupshup_cp_'+uid,JSON.stringify(
   {fo:foCount,fr:frCount,likes:totalLikes,
    grid:gj.length<120000?gj:''}))}catch(e){}
 const wireGrid=()=>{const dc=body.querySelector('[data-cpdrafts]');
  if(dc)dc.onclick=()=>showDrafts();
  body.querySelectorAll('[data-cpvid]').forEach(b=>b.onclick=()=>{
   ov.remove();closeSheet();tab='videos';view=null;feedMode='foryou';feedQ='';
   feedFocusId=b.dataset.cpvid;feedLoaded=true;renderVideos()})};
 wireGrid();
 body.querySelectorAll('[data-cptab]').forEach(b=>b.onclick=()=>{cpTab=b.dataset.cptab;
  body.querySelectorAll('[data-cptab]').forEach(x=>x.classList.toggle('on',x===b));
  body.querySelector('#cpGrid').innerHTML=grid(tabList());wireGrid()});
 const fb=body.querySelector('[data-followbtn]');
 if(fb)fb.onclick=()=>toggleFollow(uid);
 wireReq(body);
 const pl=body.querySelector('#cpPlus');if(pl)pl.onclick=goEdit;
 const ed=body.querySelector('#cpEdit');
 if(ed)ed.onclick=()=>{ov.remove();tab='settings';settingsPage('profile')};
 const sh=body.querySelector('#cpShare');
 if(sh)sh.onclick=shareProfile;
 const msg=body.querySelector('#cpMsg');
 if(msg)msg.onclick=()=>cpChatAction(msg);
 wireCpExtras(body);
 body.querySelectorAll('[data-cplist]').forEach(b=>b.onclick=()=>
  openFollowPage(uid,b.dataset.cplist,{following,followers,foCount,frCount}));
}
/* v75: Videos jaisa poora Following/Followers page + following list chhupana */
async function openFollowPage(uid,startTab,pre){
 pauseFeedForOverlay();
 const p=profiles[uid];if(!p){maybeResumeFeed();return}
 document.querySelector('.fpage')?.remove();
 const mine=uid===me.id,hidden=!mine&&hideFollowingOf(p);
 let following=pre?.following||[],followers=pre?.followers||[];
 let foCount=pre?.foCount??following.length,frCount=pre?.frCount??followers.length;
 let cur=startTab==='following'?'following':'followers',q='';
 const ov=document.createElement('div');ov.className='fpage';
 ov.innerHTML=`<div class="fphead"><button class="cpback" id="fpBack" aria-label="Wapas">${ic('back',24)}</button>
   <div class="fptitle">@${esc(p.username||'')}</div><span style="width:40px"></span></div>
  <div class="fptabs">
   <button data-fptab="following">Following <b id="fpFoN">${fmtN(foCount)}</b></button>
   <button data-fptab="followers">Followers <b id="fpFrN" data-followersof="${uid}" data-n="${frCount}">${fmtN(frCount)}</b></button>
  </div>
  <div class="fpsearch">${ic('search',18)}<input id="fpQ" placeholder="Naam ya @username dhundo"
    autocomplete="off" autocapitalize="none"></div>
  <div class="fpbody" id="fpBody"></div>`;
 document.body.append(ov);
 const body=ov.querySelector('#fpBody');
 ov.querySelector('#fpBack').onclick=()=>{ov.remove();maybeResumeFeed()};
 const rowHtml=id=>{const u=profiles[id];if(!u||blocks.includes(id))return'';
  const on=myFollows.includes(id),back=!on&&myFollowers.includes(id)&&id!==me.id;
  return `<div class="fprow"><button class="flmain" data-fpuser="${id}">${av(u)}
   <span class="grow"><b>${esc(u.name||'')}${isAdminP(u)?' ':''}</b>
   <small>@${esc(u.username||'')}${id===me.id?' · Tum':''}</small></span></button>
   ${id===me.id?'':`<button class="cpfollow sm${on?' on':''}" data-followbtn="${id}">${on?'Following':back?'Follow back':'Follow'}</button>`}
  </div>`};
 const render=()=>{
  ov.querySelectorAll('[data-fptab]').forEach(b=>b.classList.toggle('on',b.dataset.fptab===cur));
  if(cur==='following'&&hidden){
   body.innerHTML=`<div class="fpempty"><div class="fpemptyic"></div>
    <b>Following list private hai</b>
    <p>${esc(p.name||'This person')} ne apni following list chhupa rakhi hai. Followers upar wale tab mein dekh sakte ho.</p></div>`;
   return}
  let ids=cur==='following'?following:followers;
  if(q){const t=q.toLowerCase();
   ids=ids.filter(id=>{const u=profiles[id];return u&&((u.name||'')+' @'+(u.username||'')).toLowerCase().includes(t)})}
  body.innerHTML=(ids.length?ids.map(rowHtml).join('')
   :`<div class="fpempty"><div class="fpemptyic">${cur==='following'?'':''}</div>
     <b>${q?'Koi nahi mila':cur==='following'?(mine?'Tum ne abhi kisi ko follow nahi kiya':'Abhi kisi ko follow nahi kiya'):'Abhi koi follower nahi hai'}</b>
     <p>${q?'Dusra naam likh kar dekho.':cur==='following'?'Videos mein pasand aane wale bande ko follow karo, woh yahan dikhega.':'Jab log follow karenge, woh yahan dikhenge.'}</p></div>`)
   +(mine&&cur==='following'&&!q?`<button class="fphide" id="fpHide">${hideFollowingOf(me)
     ?' Tumhari following list chhupi hui hai — setting badlo'
     :' Following list hide karo'}</button>`:'');
  body.querySelectorAll('[data-fpuser]').forEach(b=>b.onclick=()=>openCreatorProfile(b.dataset.fpuser));
  body.querySelectorAll('[data-followbtn]').forEach(b=>b.onclick=()=>toggleFollow(b.dataset.followbtn));
  const hb=body.querySelector('#fpHide');
  if(hb)hb.onclick=()=>{ov.remove();tab='settings';view=null;render();settingsPage('privacy')};
 };
 ov.querySelectorAll('[data-fptab]').forEach(b=>b.onclick=()=>{cur=b.dataset.fptab;render()});
 ov.querySelector('#fpQ').oninput=e=>{q=e.target.value.trim();render()};
 render();
 if(!pre){ /* seedha khula hai (instant profile se) — data peeche se lao */
  try{const[fg,fr]=await Promise.all([
    sb.from('follows').select('following_id').eq('follower_id',uid),
    sb.from('follows').select('follower_id').eq('following_id',uid)]);
   following=(fg.data||[]).map(x=>x.following_id);
   followers=(fr.data||[]).map(x=>x.follower_id);
   foCount=following.length;frCount=followers.length;
   try{const{data:fc,error:fe}=await sb.rpc('follow_counts',{uid});
    const row=Array.isArray(fc)?fc[0]:fc;
    if(!fe&&row){foCount=+row.following_count||0;frCount=+row.followers_count||0}}catch(e){}
   const a=ov.querySelector('#fpFoN'),b=ov.querySelector('#fpFrN');
   if(a)a.textContent=fmtN(foCount);
   if(b){b.textContent=fmtN(frCount);b.dataset.n=frCount}
   if(document.body.contains(ov))render();
  }catch(e){}}
}
async function shareProfile(){
 const url=location.origin+location.pathname+'?user='+encodeURIComponent(me.username||'');
 const text='GupShup par mujhe follow karo  @'+(me.username||'');
 pauseFeedForOverlay();
 try{if(navigator.share){await navigator.share({title:'GupShup',text,url});maybeResumeFeed();return}}catch(e){maybeResumeFeed();if(e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(text+'\n'+url);toast('Profile link copy ho gaya, dost ko bhejo ')}
 catch(e){toast(url)}
}
function shareVideo(id){
 const url=location.origin+location.pathname+'?video='+encodeURIComponent(id);
 const v=feedVideos.find(x=>x.id===id);
 const text='GupShup par ye video dekho  '+capOf(v);
 pauseFeedForOverlay();
 const countShare=async()=>{feedShares.push({video_id:id,user_id:me.id});
  document.querySelectorAll(`[data-sharecount="${id}"]`).forEach(e=>e.textContent=fmtN(vShares(id).length));
  const{error}=await sb.from('video_shares').insert({video_id:id,user_id:me.id});
  if(error){feedShares.pop();
   document.querySelectorAll(`[data-sharecount="${id}"]`).forEach(e=>e.textContent=fmtN(vShares(id).length))}};
 sheet(`<h3>Share karo</h3>
  ${(v&&v.user_id!==me.id&&vMeta(v).reuse===false&&!iRepostedVideo(id))?'':`<button class="setrow" id="shRepost"><span class="grow"><div class="t">${iRepostedVideo(id)?'Repost khatam karo':'Repost karo'}</div>
   <div class="d">Tumhare followers ko ye video dikhegi</div></span></button>`}
  <button class="setrow" id="shSend"><span class="grow"><div class="t">Share karo</div></span></button>
  <button class="setrow" id="shCopy"><span class="grow"><div class="t">Link copy karo</div></span></button>
  ${(v&&(v.user_id===me.id||(privOf(profiles[v.user_id]).downloads!==false&&vMeta(v).reuse!==false)))
   ?'<button class="setrow" id="shDl"><span class="grow"><div class="t">Download video</div><div class="d">Gallery mein save hogi</div></span></button>':''}`,()=>{
  const dl=$('#shDl');if(dl)dl.onclick=()=>{closeSheet();downloadVideoOffline(v);maybeResumeFeed()};
  const rp=$('#shRepost');if(rp)rp.onclick=async()=>{closeSheet();await toggleVideoRepost(id);maybeResumeFeed()};
  let shareCounted=false;
  const countOnce=()=>{if(!shareCounted){shareCounted=true;countShare()}};
  $('#shSend').onclick=async()=>{closeSheet();
   try{
    if(navigator.share){await navigator.share({title:'GupShup',text,url});countOnce()}
    else{await navigator.clipboard.writeText(text+'\n'+url);countOnce();toast('Link copy ho gaya')}
   }catch(e){
    if(e.name!=='AbortError'){
     try{await navigator.clipboard.writeText(text+'\n'+url);countOnce();toast('Link copy ho gaya')}
     catch(_){toast(url)}}}
   maybeResumeFeed()};
  $('#shCopy').onclick=async()=>{closeSheet();
   try{await navigator.clipboard.writeText(text+'\n'+url);toast('Link copy ho gaya')}
   catch(e){toast(url)}maybeResumeFeed()};
 });
}
function videoCommentsSheet(id,replyTo){/* v96: TikTok jaisa — video peeche chalta rahe */
 const v=feedVideos.find(x=>x.id===id);if(!v){maybeResumeFeed();return}
 const rows=vComments(id).filter(c=>!blocks.includes(c.user_id)&&!blockedBy.includes(c.user_id));
 const byId=new Map(rows.map(c=>[c.id,c]));
 const topOf=c=>{let cur=c,guard=0;
  while(cur&&cur.parent_id&&byId.has(cur.parent_id)&&guard++<20)cur=byId.get(cur.parent_id);
  return cur};
 const tops=rows.filter(c=>!c.parent_id||!byId.has(c.parent_id));
 const repliesOf=pid=>rows.filter(c=>c.parent_id&&topOf(c)?.id===pid&&c.id!==pid);
 const clikes=cid=>feedCommentLikes.filter(x=>x.comment_id===cid);
 const iCliked=cid=>clikes(cid).some(x=>x.user_id===me.id);
 const row=(c,sub)=>{const p=profiles[c.user_id]||{};const lk=iCliked(c.id);
  return `<div class="vcrow${sub?' sub':''}">
   <button class="vcav" data-vcuser="${c.user_id}">${av(p)}</button>
   <div class="grow">
    <button class="vcname" data-vcuser="${c.user_id}">${esc(p.name||'User')}${isAdminP(p)?' ':''}</button>
    <div class="vcbody">${richText(settings().privacy.commentFilter?cleanBadWords(c.body):c.body)}</div>
    <div class="vcmeta"><span>${agoRoman(c.created_at)}</span>
     ${v.comments_on===false?'':`<button data-vcreply="${c.id}" data-vcname="${esc(p.username||'')}">Reply</button>`}
     ${c.user_id===me.id||iAmAdmin()?`<button data-cdel="${c.id}">Delete</button>`:''}
    </div>
    ${sub?'':repliesOf(c.id).map(r=>row(r,true)).join('')}
   </div>
   <button class="vclike${lk?' on':''}" data-vclike="${c.id}" aria-label="Comment like">
    <svg viewBox="0 0 24 24" width="18" height="18" fill="${lk?'#fe2c55':'none'}" stroke="${lk?'#fe2c55':'#8fa9c4'}" stroke-width="1.9" stroke-linejoin="round"><path d="M12 20.7C6.4 17 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7.1-9 10.8z"/></svg>
    <small>${clikes(c.id).length?fmtN(clikes(c.id).length):''}</small></button>
  </div>`};
 sheet(`<div class="vcsheet">
  <div class="vcdrag" id="vcDrag"><span></span></div>
  <div class="vchead"><span></span><b>${fmtN(rows.length)} comments</b>
   <button class="vcx" id="vcX" aria-label="Band karo">×</button></div>
  <div class="vclist" id="vcList">${tops.length?tops.map(c=>row(c,false)).join('')
   :'<div class="cpempty">Abhi koi comment nahi hai.<br>Pehla comment tum karo!</div>'}</div>
  ${v.comments_on===false?'<p class="small muted" style="text-align:center;padding:10px">Is video par comments band hain.</p>'
   :`<div class="vcemoji">${['❤️','😂','🔥','👏','😍','🙏','💯','😮'].map(e=>`<button data-vcemo="${e}">${e}</button>`).join('')}</div>
     ${replyTo?`<div class="vcreplying">Reply to @${esc(replyTo.name)}
       <button id="vcReplyX" aria-label="Reply band karo">×</button></div>`:''}
     <div class="vcform">${av(me)}
      <input id="vcIn" placeholder="${replyTo?'Reply likho…':'Comment likho…'}" maxlength="300" autocomplete="off">
      <button class="vcsend" id="vcSend" aria-label="Bhejo">${ic('send',21)}</button></div>`}
 </div>`,()=>{
  $('#vcX').onclick=closeSheet;
  {const sh=document.querySelector('.modal .sheet'),hd=$('#vcDrag');
   if(sh&&hd){let y0=null,dy=0;
    hd.addEventListener('touchstart',e=>{y0=e.touches[0].clientY;dy=0;sh.style.transition='none'},{passive:true});
    hd.addEventListener('touchmove',e=>{if(y0==null)return;dy=Math.max(0,e.touches[0].clientY-y0);
     sh.style.transform=`translateY(${dy}px)`},{passive:true});
    hd.addEventListener('touchend',()=>{sh.style.transition='transform .22s ease';
     if(dy>90){sh.style.transform='translateY(105%)';setTimeout(closeSheet,200)}
     else sh.style.transform='';y0=null});}}
  const list=$('#vcList');if(list)list.scrollTop=list.scrollHeight;
  document.querySelectorAll('[data-vcuser]').forEach(b=>b.onclick=()=>{closeSheet();openCreatorProfile(b.dataset.vcuser)});
  document.querySelectorAll('[data-vcreply]').forEach(b=>b.onclick=()=>
   videoCommentsSheet(id,{id:b.dataset.vcreply,name:b.dataset.vcname}));
  const rx=$('#vcReplyX');if(rx)rx.onclick=()=>videoCommentsSheet(id);
  document.querySelectorAll('[data-vcemo]').forEach(b=>b.onclick=()=>{
   const i=$('#vcIn');if(i){i.value+=b.dataset.vcemo;i.focus()}});
  document.querySelectorAll('[data-vclike]').forEach(b=>b.onclick=async()=>{
   const cid=b.dataset.vclike;
   if(_busyKeys.has('clike'+cid))return;_busyKeys.add('clike'+cid);
   try{
   const was=iCliked(cid);
   if(was){feedCommentLikes=feedCommentLikes.filter(x=>!(x.comment_id===cid&&x.user_id===me.id));
    sb.from('video_comment_likes').delete().eq('comment_id',cid).eq('user_id',me.id).then(()=>{},()=>{})}
   else{feedCommentLikes.push({comment_id:cid,user_id:me.id});
    const{error}=await sb.from('video_comment_likes').insert({comment_id:cid,user_id:me.id});
    if(error){feedCommentLikes=feedCommentLikes.filter(x=>!(x.comment_id===cid&&x.user_id===me.id));
     toast('Comment like wala option jald aa raha hai');videoCommentsSheet(id,replyTo);return}}
   videoCommentsSheet(id,replyTo);
   }finally{_busyKeys.delete('clike'+cid)}});
  document.querySelectorAll('[data-cdel]').forEach(b=>b.onclick=async()=>{
   b.disabled=true;
   const{error}=await sb.from('video_comments').delete().eq('id',b.dataset.cdel);
   if(error){b.disabled=false;return toast('Comment delete nahi hua, dobara try karo')}
   feedComments=feedComments.filter(x=>x.id!==b.dataset.cdel&&x.parent_id!==b.dataset.cdel);
   document.querySelectorAll(`[data-commentcount="${id}"]`).forEach(e=>e.textContent=fmtN(vComments(id).length));
   videoCommentsSheet(id)});
  const send=$('#vcSend');if(!send)return;
  if(!canCommentOn(v)){const inp2=$('#vcIn');
   if(inp2){inp2.disabled=true;inp2.placeholder='Comments are off for you'}
   send.disabled=true;return}
  const doSend=async()=>{const body=$('#vcIn').value.trim();if(!body)return;
   send.disabled=true;
   let ins={video_id:id,user_id:me.id,body};
   if(replyTo){
    const parentRow=feedComments.find(x=>x.id===replyTo.id);
    ins.parent_id=parentRow&&parentRow.parent_id?parentRow.parent_id:replyTo.id;
   }
   let{data,error}=await sb.from('video_comments').insert(ins).select().single();
   if(error&&replyTo){ /* parent_id column na ho to @naam ke saath bhej do */
    const r=await sb.from('video_comments')
     .insert({video_id:id,user_id:me.id,body:'@'+replyTo.name+' '+body}).select().single();
    data=r.data;error=r.error}
   if(error){send.disabled=false;return toast('Comment nahi gaya, dobara try karo')}
   feedComments.push(data);
   document.querySelectorAll(`[data-commentcount="${id}"]`).forEach(e=>e.textContent=fmtN(vComments(id).length));
   videoCommentsSheet(id)};
  send.onclick=doSend;
  $('#vcIn').onkeydown=e=>{if(e.key==='Enter')doSend()};
  if(replyTo)setTimeout(()=>$('#vcIn')?.focus(),80);
 });
}
function deleteFeedVideo(id){
 confirmSheet('Video delete karo?','Ye video sab ke liye delete ho jayegi aur storage se bhi saaf ho jayegi.','Haan, delete karo',async()=>{
  const v=feedVideos.find(x=>x.id===id);
  const{error}=await sb.from('videos').delete().eq('id',id);
  if(error)return toast('Delete nahi hui: '+error.message);
  const paths=[v&&storagePathOf(v.video_url),v&&storagePathOf(v.cover_url)].filter(Boolean);
  if(paths.length)try{await sb.storage.from('gupshup').remove(paths)}catch(e){}
  feedVideos=feedVideos.filter(x=>x.id!==id);
  toast('Video delete ho gayi ');renderVideos()});
}
/* ---------- v50/v54: Videos upload — poora Videos jaisa real flow
   Screens: Choose/Record/Drafts -> Full-screen Preview + Trim
   -> Post (cover, caption, hashtags, tag people, audience, toggles,
   sab se neeche High quality toggle) -> real progress.
   High quality OFF = normal saaf, ON = sab se saaf (bari file). */
function uploadWithProgress(f,prefix,onProgress,label,opts={}){
 return new Promise(async resolve=>{
  const path=`${me?me.id:user.id}/${prefix}${Date.now()}-${(f.name||'video.mp4').replace(/[^\w.\-]/g,'_')}`;
  let token=CFG.SUPABASE_ANON_KEY;
  try{const{data}=await sb.auth.getSession();if(data?.session?.access_token)token=data.session.access_token}catch(e){}
  const xhr=new XMLHttpRequest();
  xhr.open('POST',CFG.SUPABASE_URL+'/storage/v1/object/gupshup/'+path.split('/').map(encodeURIComponent).join('/'));
  xhr.setRequestHeader('apikey',CFG.SUPABASE_ANON_KEY);
  xhr.setRequestHeader('Authorization','Bearer '+token);
  xhr.setRequestHeader('x-upsert','false');
  if(f.type)xhr.setRequestHeader('Content-Type',f.type);
  const pid=opts.id||('up-'+path);
  const ct=opts.token||null;
  if(ct&&ct.cancelled){shadeDone(pid);return resolve(null)}
  if(label)shadeProg(pid,label,0,{loaded:0,total:f.size||0,
   cancel:ct?()=>ct.cancel():null});
  xhr.upload.onprogress=e=>{if(e.lengthComputable){const pc=Math.round(e.loaded/e.total*100);
   if(onProgress)onProgress(pc,e.loaded,e.total);if(label)shadeProg(pid,label,pc,{loaded:e.loaded,total:e.total,cancel:ct?()=>ct.cancel():null})}};
  xhr.onload=()=>{if(label)shadeDone(pid);if(xhr.status>=200&&xhr.status<300){
    resolve(sb.storage.from('gupshup').getPublicUrl(path).data.publicUrl)}
   else resolve(null)};
  xhr.onerror=()=>{if(label)shadeDone(pid);resolve(null)};
  xhr.onabort=()=>{if(label)shadeDone(pid);resolve(null)};
  if(ct)ct.abort=()=>{try{xhr.abort()}catch(e){}};
  xhr.send(f);
 });
}
/* Drafts phone mein hi save (IndexedDB) — video file samet.
   v112 BUG FIX: pehle draftSave error par bhi "save ho gaya" bolta tha
   (onerror bhi resolve karta tha aur hamesha true lautata tha), is liye
   Ali ki draft video khamoshi se kho gayi. Ab transaction mukammal honay
   ka intezaar hota hai, phir parh kar verify hota hai; fail ho to saaf
   bata kar video screen par hi rehti hai. */
function draftDB(){return new Promise((res,rej)=>{
 const r=indexedDB.open('gupshup-drafts',1);
 r.onupgradeneeded=()=>r.result.createObjectStore('drafts',{keyPath:'id'});
 r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function draftAll(){try{const db=await draftDB();
 return await new Promise(res=>{const q=db.transaction('drafts').objectStore('drafts').getAll();
  q.onsuccess=()=>res((q.result||[]).sort((a,b)=>b.at-a.at));q.onerror=()=>res([])})}catch(e){return[]}}
async function draftSave(d){
 try{
  if(navigator.storage?.persist)navigator.storage.persist().catch(()=>{});
  const db=await draftDB();
  await new Promise((res,rej)=>{
   const tx=db.transaction('drafts','readwrite');
   tx.objectStore('drafts').put(d);
   tx.oncomplete=res;tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error)});
  /* parh kar verify — file asal mein wahan hai ya nahi */
  const back=await new Promise(res=>{
   const q=db.transaction('drafts').objectStore('drafts').get(d.id);
   q.onsuccess=()=>res(q.result);q.onerror=()=>res(null)});
  return !!(back&&back.file&&back.file.size>0);
 }catch(e){return false}}
async function draftDel(id){try{const db=await draftDB();
 await new Promise(res=>{const tx=db.transaction('drafts','readwrite');
  tx.objectStore('drafts').delete(id);
  tx.oncomplete=res;tx.onerror=res;tx.onabort=res})}catch(e){}}
async function showDrafts(){
 const drafts=await draftAll();
 document.querySelector('.draftpage')?.remove();
 const ov=document.createElement('div');ov.className='draftpage';
 ov.innerHTML=`<div class="drafthead"><button class="draftback" id="draftBack" aria-label="Back">${ic('back',26)}</button>
  <b>Drafts</b><span style="width:40px"></span></div>
  ${drafts.length?`<div class="draftgrid">${drafts.map(d=>`
   <div class="drafttile" data-draftopen="${esc(d.id)}" role="button" tabindex="0">
    ${d.coverUrl?`<img src="${esc(d.coverUrl)}" alt="">`:'<span class="drafttileimg"></span>'}
    <button class="draftdel" data-draftdel="${esc(d.id)}" aria-label="Delete draft">${ic('trash',17)}<span>Delete</span></button>
    <span class="drafttilecap">${esc((d.caption||'Video draft').slice(0,40))}</span>
    <span class="drafttilemeta">${agoRoman(d.at||Date.now())}${d.file?.size?' · '+(d.file.size/1048576).toFixed(1)+' MB':''}</span>
   </div>`).join('')}</div>`
  :'<div class="draftempty"><b>No drafts yet</b><span>While posting a video, tap Drafts and it will be saved here.</span></div>'}`;
 document.body.append(ov);
 ov.querySelector('#draftBack').onclick=()=>{ov.remove();maybeResumeFeed()};
 ov.querySelectorAll('[data-draftopen]').forEach(t=>t.onclick=e=>{
  if(e.target.closest('[data-draftdel]'))return;
  const d=drafts.find(x=>x.id===t.dataset.draftopen);if(!d)return;
  ov.remove();closeSheet();uploadVideoSheet(d.file,d)});
 ov.querySelectorAll('[data-draftdel]').forEach(b=>b.onclick=e=>{
  e.stopPropagation();
  confirmSheet('Delete this draft?','This draft video will be deleted from this phone. It cannot be recovered.','Delete draft',async()=>{
   await draftDel(b.dataset.draftdel);
   const left=await draftAll();
   document.querySelectorAll('.draftcelln').forEach(n=>n.textContent=left.length);
   if(!left.length)document.querySelectorAll('[data-cpdrafts]').forEach(n=>n.remove());
   toast('Draft deleted');showDrafts()})});
}
/* v86: + dabao to seedhi gallery khulay — beech mein koi page nahi.
   Gallery band/cancel karo to app wahi rehta hai jahan thay. */
async function pickVideoDirect(){pauseFeedForOverlay();
 const drafts=await draftAll();
 if(drafts.length){
  sheet(`<h3>Create video</h3>
   <button class="setrow" id="cvNew"><span class="grow"><div class="t">Upload video</div>
    <div class="d">Choose a video from your gallery</div></span></button>
   <button class="setrow" id="cvDrafts"><span class="grow"><div class="t">Drafts (${drafts.length})</div>
    <div class="d">Your saved draft videos</div></span></button>`,()=>{
   $('#cvNew').onclick=()=>{closeSheet();pickVideoFile()};
   $('#cvDrafts').onclick=()=>showDrafts();
  });
  return;
 }
 pickVideoFile();
}
function pickVideoFile(){
 const inp=document.createElement('input');
 inp.type='file';inp.accept='video/*';
 inp.style.display='none';document.body.append(inp);
 inp.onchange=()=>{const f=inp.files&&inp.files[0];inp.remove();
  if(f)uploadVideoSheet(f);else maybeResumeFeed()};
 inp.oncancel=()=>{inp.remove();maybeResumeFeed()};
 inp.click();
}
/* v112: Allow high-quality uploads OFF ho to video asal mein halki
   quality (854px) mein dobara banti hai, trim samet. Na ban sakay to
   null — caller sach bata kar asal file bhejta hai. */
async function convertStandard(st,token,onPct){
 if(typeof MediaRecorder==='undefined')return null;
 const vid=document.createElement('video');
 vid.src=st.url;vid.muted=true;vid.playsInline=true;vid.preload='auto';
 try{
  await new Promise((res,rej)=>{vid.onloadedmetadata=res;vid.onerror=rej;
   setTimeout(rej,8000)});
  if(!vid.captureStream)return null;
  const vw=vid.videoWidth||720,vh=vid.videoHeight||1280;
  const sc=Math.min(1,854/Math.max(vw,vh));
  if(sc>=1&&st.file.size<3*1048576)return null; /* pehle hi chhoti hai */
  const c=document.createElement('canvas');
  c.width=Math.round(vw*sc/2)*2;c.height=Math.round(vh*sc/2)*2;
  const cx=c.getContext('2d');
  const stream=c.captureStream(30);
  try{vid.captureStream().getAudioTracks().forEach(t=>stream.addTrack(t))}catch(e){}
  const mime=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9,opus','video/webm']
   .find(m=>{try{return MediaRecorder.isTypeSupported(m)}catch(e){return false}});
  if(!mime)return null;
  const rec=new MediaRecorder(stream,{mimeType:mime,
   videoBitsPerSecond:1200000,audioBitsPerSecond:96000});
  const chunks=[];rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  const done=new Promise(r=>rec.onstop=r);
  const start=st.trimS||0,end=st.trimE>start?st.trimE:(st.dur||vid.duration||0);
  vid.currentTime=start;
  await new Promise(r=>{const h=()=>{vid.removeEventListener('seeked',h);r()};
   vid.addEventListener('seeked',h);setTimeout(r,1500)});
  rec.start(250);vid.muted=false;
  await vid.play();
  await new Promise(res=>{
   const tick=()=>{
    cx.drawImage(vid,0,0,c.width,c.height);
    if(onPct&&end>start)onPct(Math.min(100,Math.round((vid.currentTime-start)/(end-start)*100)));
    if(token?.cancelled||vid.currentTime>=end-0.05||vid.ended){vid.pause();res();return}
    requestAnimationFrame(tick)};
   tick()});
  rec.stop();await done;
  if(token?.cancelled)return null;
  const blob=new Blob(chunks,{type:mime.split(';')[0]});
  if(!blob.size||blob.size>=st.file.size)return null;
  const ext=mime.includes('mp4')?'mp4':'webm';
  return new File([blob],'video.'+ext,{type:blob.type});
 }catch(e){return null}
 finally{vid.removeAttribute('src');try{vid.load()}catch(e){}}
}
const svgI=(paths,fill)=>`<svg viewBox="0 0 24 24" width="23" height="23" fill="${fill||'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
function uploadVideoSheet(picked,draft){pauseFeedForOverlay();
 const st={file:null,url:null,dur:0,trimS:0,trimE:0,highQuality:settings().chats.uploadHQ!==false,
  caption:'',audience:'everyone',comments:true,reuse:true,
  location:'',link:'',language:'ur',disclosure:'',adult:false,
  ovText:'',ovSticker:'',filter:'',speed:1,
  tagged:[],coverBlob:null,coverUrl:'',coverAt:null,draftId:draft?.id||null,busy:false};
 if(draft){Object.assign(st,{caption:draft.caption||'',audience:draft.audience||'everyone',
  comments:draft.comments!==false,reuse:draft.reuse!==false,
  location:draft.location||'',link:draft.link||'',language:draft.language||'ur',
  disclosure:draft.disclosure||'',adult:!!draft.adult,
  ovText:draft.ovText||'',ovSticker:draft.ovSticker||'',filter:draft.filter||'',speed:draft.speed||1,
  tagged:draft.tagged||[],highQuality:draft.highQuality!==false,
  trimS:draft.trimS||0,trimE:draft.trimE||0,coverAt:draft.coverAt,coverUrl:draft.coverUrl||''})}
 const ov=document.createElement('div');ov.className='upflow';document.body.append(ov);
 const close=()=>{if(st.busy)return;ov.remove();if(st.url)URL.revokeObjectURL(st.url)};
 const q=(s,r=ov)=>r.querySelector(s), qa=(s,r=ov)=>[...r.querySelectorAll(s)];
 const audLbl={everyone:'Everyone',friends:'Friends',onlyme:'Only me'};

 function setFile(f){
  if(!f)return;
  if(f.size>100*1024*1024)return toast('Video bohat bari hai (100MB se zyada). Choti video chuno');
  st.file=f;if(st.url)URL.revokeObjectURL(st.url);
  st.url=URL.createObjectURL(f);st.dur=0;
  screenPreview();
 }
 /* ---- Screen 2: Full-screen preview + trim ---- */
 function screenPreview(){
  ov.innerHTML=`<div class="upprev">
   <video id="upVid" src="${st.url}" loop playsinline autoplay${st.filter?' style="filter:'+vidFilterCss(st.filter)+'"':''}></video>
   <div class="upprevgrad"></div>
   ${st.ovText?`<div class="upovtext" id="upOvText">${esc(st.ovText)}</div>`:''}
   ${st.ovSticker?`<div class="upovstk" id="upOvStk">${esc(st.ovSticker)}</div>`:''}
   <div class="uphead over"><button class="upclose" id="upBack" aria-label="Close">${svgI('<path d="M6 6l12 12M18 6L6 18"/>')}</button>
    <span style="width:40px"></span></div>
   <div class="uptools">
    <button class="uptool" id="upToolText"><span class="uptoolic">${svgI('<path d="M5 6V4h14v2M12 4v16M9 20h6"/>')}</span>Text</button>
    <button class="uptool" id="upToolStk"><span class="uptoolic">${svgI('<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c1 1.2 2.2 1.8 3.5 1.8s2.5-.6 3.5-1.8"/><circle cx="9" cy="10" r=".6" fill="currentColor"/><circle cx="15" cy="10" r=".6" fill="currentColor"/>')}</span>Stickers</button>
    <button class="uptool" id="upToolFilt"><span class="uptoolic">${svgI('<circle cx="9" cy="9" r="5.5"/><circle cx="15" cy="15" r="5.5"/>')}</span>Filters</button>
    <button class="uptool" id="upToolSpeed"><span class="uptoolic">${svgI('<path d="M4 14a8 8 0 1 1 16 0"/><path d="M12 14l4-4"/><path d="M2 14h20"/>')}</span>Speed</button>
    <button class="uptool" id="upToolCover"><span class="uptoolic">${svgI('<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9.3h16M4 14.7h16M9.3 4v16M14.7 4v16"/>')}</span>Edit cover</button>
   </div>
   <div id="upToolPanel"></div>
   <div class="upplayic" id="upPlayIc" style="display:none">▶</div>
   <div class="upprevbot">
    <div class="uptrimrow"><span id="upTS">0:00</span>
     <div class="trimbar grow"><div class="trimtrack"></div><div class="trimsel" id="upTrimSel"></div>
      <input id="upTrimStart" class="trimrange" type="range" min="0" max="0" step="0.1" value="0">
      <input id="upTrimEnd" class="trimrange" type="range" min="0" max="0" step="0.1" value="0"></div>
     <span id="upTE">0:00</span></div>
    <div class="upbtnrow">
     <button class="upbtn ghost" id="upEdDraft">Drafts</button>
     <button class="upbtn primary" id="upNext">Next</button></div>
   </div></div>`;
  const v=q('#upVid');
  v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})});
  v.onclick=()=>{const ic=q('#upPlayIc');
   if(v.paused){v.muted=false;v.play().catch(()=>{});ic.style.display='none'}
   else{v.pause();ic.style.display='grid'}};
  q('#upBack').onclick=()=>{v.pause();close()};
  const upd=()=>{const ts=q('#upTrimStart'),te=q('#upTrimEnd');if(!ts)return;
   st.trimS=parseFloat(ts.value);st.trimE=parseFloat(te.value);
   if(st.trimE-st.trimS>60){if(document.activeElement===ts)st.trimE=st.trimS+60;else st.trimS=st.trimE-60;ts.value=st.trimS;te.value=st.trimE}
   if(st.trimE-st.trimS<1){st.trimE=Math.min(st.dur,st.trimS+1);te.value=st.trimE}
   q('#upTS').textContent=fmtDur(st.trimS);q('#upTE').textContent=fmtDur(st.trimE);
   const sel=q('#upTrimSel');
   if(sel&&st.dur){sel.style.left=(st.trimS/st.dur*100)+'%';sel.style.width=((st.trimE-st.trimS)/st.dur*100)+'%'}};
  v.onloadedmetadata=()=>{st.dur=v.duration||0;
   if(!st.trimE||st.trimE>st.dur){st.trimS=0;st.trimE=Math.min(st.dur,60)}
   const ts=q('#upTrimStart'),te=q('#upTrimEnd');
   ts.max=st.dur;te.max=st.dur;ts.value=st.trimS;te.value=st.trimE;upd();
   try{v.currentTime=st.trimS}catch(e){}
   v.ontimeupdate=()=>{if(!v.paused&&st.trimE&&v.currentTime>=st.trimE){
    try{v.currentTime=st.trimS}catch(e){}}}};
  v.onerror=()=>{toast('Ye video is phone par nahi khuli. MP4 wali try karo');close()};
  q('#upTrimStart').oninput=()=>{upd();try{v.currentTime=st.trimS}catch(e){}};
  q('#upTrimEnd').oninput=upd;
  q('#upNext').onclick=async()=>{v.pause();
   if(!st.coverBlob)await captureCover(v,st.coverAt??Math.min(st.trimS+0.5,st.trimE));
   screenPost()};
  q('#upToolSpeed').onclick=()=>{const sp=[0.5,1,1.5,2];
   panel.innerHTML=`<div class="uppanel"><div class="uppanelhead"><b>Speed</b><button id="upPanelX">✕</button></div>
    <div class="vlspeeds big">${sp.map(x=>`<button data-upspeed="${x}" class="${(st.speed||1)===x?'on':''}">${x}x</button>`).join('')}</div></div>`;
   q('#upPanelX').onclick=()=>panel.innerHTML='';
   qa('[data-upspeed]').forEach(b=>b.onclick=()=>{st.speed=parseFloat(b.dataset.upspeed);v.playbackRate=st.speed;
    qa('[data-upspeed]').forEach(x=>x.classList.toggle('on',x===b))})};
  q('#upToolCover').onclick=async()=>{v.pause();
   if(!st.coverBlob)await captureCover(v,st.coverAt??Math.min(st.trimS+0.5,st.trimE));
   screenCover('preview')};
  q('#upEdDraft').onclick=()=>saveDraft(v);
  const panel=q('#upToolPanel');
  const paintOv=()=>{let t=q('#upOvText');
   if(st.ovText&&!t){t=document.createElement('div');t.className='upovtext';t.id='upOvText';
    q('.upprev').insertBefore(t,q('.upprevgrad').nextSibling)}
   if(t){t.textContent=st.ovText;t.style.display=st.ovText?'':'none'}
   let k=q('#upOvStk');
   if(st.ovSticker&&!k){k=document.createElement('div');k.className='upovstk';k.id='upOvStk';
    q('.upprev').insertBefore(k,q('.upprevgrad').nextSibling)}
   if(k){k.textContent=st.ovSticker;k.style.display=st.ovSticker?'':'none'}};
  q('#upToolText').onclick=()=>{v.pause();
   panel.innerHTML=`<div class="uppanel"><input id="upOvIn" maxlength="60"
     placeholder="Add text" value="${esc(st.ovText)}">
    <button class="uppaneldone" id="upOvDone">Done</button></div>`;
   const inp=q('#upOvIn');inp.focus();
   inp.oninput=()=>{st.ovText=inp.value.trim();paintOv()};
   q('#upOvDone').onclick=()=>{panel.innerHTML='';v.play().catch(()=>{})}};
  q('#upToolStk').onclick=()=>{const ems=['😀','😂','😍','🔥','❤️','👍','😮','🎉','⭐','💯','🙏','😎','🥳','🤪','👑','💎','🌈','🦋','🍕','⚡','💥','🫶','🤩','😜'];
   panel.innerHTML=`<div class="uppanel stk">${ems.map(e=>
    `<button class="upstkbtn ${st.ovSticker===e?'on':''}" data-stk="${e}">${e}</button>`).join('')}
    ${st.ovSticker?'<button class="uppaneldone" id="upStkOff">Remove</button>':''}</div>`;
   qa('[data-stk]').forEach(b=>b.onclick=()=>{st.ovSticker=b.dataset.stk;paintOv();panel.innerHTML=''});
   const off=q('#upStkOff');if(off)off.onclick=()=>{st.ovSticker='';paintOv();panel.innerHTML=''}};
  q('#upToolFilt').onclick=()=>{const fs=[['','Normal'],['vivid','Vivid'],['candy','Candy'],['sunset','Sunset'],['neon','Neon'],['dream','Dream'],['warm','Warm'],['cool','Cool'],['retro','Retro'],['bw','B&W']];
   panel.innerHTML=`<div class="uppanel filt">${fs.map(([k,n])=>
    `<button class="upfiltbtn ${st.filter===k?'on':''}" data-filt="${k}">
     <span style="filter:${vidFilterCss(k)||'none'}"></span>${n}</button>`).join('')}</div>`;
   qa('[data-filt]').forEach(b=>b.onclick=()=>{st.filter=b.dataset.filt;
    v.style.filter=vidFilterCss(st.filter);
    qa('[data-filt]').forEach(x=>x.classList.toggle('on',x===b))})};
 }
 function captureCover(vidEl,at){
  return new Promise(res=>{
   const done=()=>{try{
     const vw=vidEl.videoWidth||540,vh=vidEl.videoHeight||960;
     const cv=document.createElement('canvas');cv.width=540;cv.height=960;
     const cx=cv.getContext('2d');const sc=Math.max(540/vw,960/vh);
     cx.drawImage(vidEl,(540-vw*sc)/2,(960-vh*sc)/2,vw*sc,vh*sc);
     st.coverUrl=cv.toDataURL('image/jpeg',0.82);st.coverAt=at;
     cv.toBlob(b=>{st.coverBlob=b;res()},'image/jpeg',0.85);
    }catch(e){res()}};
   if(Math.abs((vidEl.currentTime||0)-at)<0.15&&vidEl.readyState>=2)return done();
   const t=setTimeout(done,2500);
   vidEl.addEventListener('seeked',()=>{clearTimeout(t);done()},{once:true});
   try{vidEl.currentTime=at}catch(e){clearTimeout(t);done()}
  });
 }
 async function saveDraft(vidEl){
  if(st.busy)return;st.busy=true;
  if(vidEl&&!st.coverBlob)await captureCover(vidEl,st.coverAt??st.trimS+0.5);
  const id=st.draftId||('d'+Date.now());
  const ok=await draftSave({id,file:st.file,caption:st.caption,audience:st.audience,
   comments:st.comments,reuse:st.reuse,location:st.location,link:st.link,
   language:st.language,disclosure:st.disclosure,adult:st.adult,tagged:st.tagged,
   ovText:st.ovText,ovSticker:st.ovSticker,filter:st.filter,speed:st.speed||1,
   highQuality:st.highQuality,trimS:st.trimS,trimE:st.trimE,coverAt:st.coverAt,
   coverUrl:st.coverUrl,at:Date.now()});
  st.busy=false;
  if(!ok)return toast('Draft could not be saved. Your video is still here, try again.');
  st.draftId=id;toast('Saved to Drafts');close();showDrafts();
 }
 /* ---- Screen 3: Post — Ali ki screenshot jaisa (safed, saaf rows) ---- */
 const icPin=svgI('<path d="M12 21.5s-7.2-5.9-7.2-11.3a7.2 7.2 0 1 1 14.4 0C19.2 15.6 12 21.5 12 21.5z" fill="currentColor" stroke="none"/><circle cx="12" cy="10" r="2.7" fill="#fff" stroke="none"/>');
 const icGlobe=svgI('<circle cx="12" cy="12" r="9.2" fill="currentColor" stroke="none"/><path d="M3.2 12h17.6M12 3.2c2.4 2.5 3.6 5.5 3.6 8.8s-1.2 6.3-3.6 8.8c-2.4-2.5-3.6-5.5-3.6-8.8S9.6 5.7 12 3.2z" stroke="#fff" stroke-width="1.5"/>');
 const icGear=svgI('<path d="M10.6 3.2a1.8 1.8 0 0 1 2.8 0l.5 1.7 1.7-.4a1.8 1.8 0 0 1 1.9 1.1l.2 1.7 1.6.6a1.8 1.8 0 0 1 1.1 2.4l-.9 1.5.9 1.5a1.8 1.8 0 0 1-1.1 2.4l-1.6.6-.2 1.7a1.8 1.8 0 0 1-1.9 1.1l-1.7-.4-.5 1.7a1.8 1.8 0 0 1-2.8 0l-.5-1.7-1.7.4a1.8 1.8 0 0 1-1.9-1.1l-.2-1.7-1.6-.6a1.8 1.8 0 0 1-1.1-2.4l.9-1.5-.9-1.5a1.8 1.8 0 0 1 1.1-2.4l1.6-.6.2-1.7a1.8 1.8 0 0 1 1.9-1.1l1.7.4z" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="3" fill="#fff" stroke="none"/>');
 const icCmt=svgI('<path d="M12 3.5C6.8 3.5 2.7 7.2 2.7 11.8c0 2.5 1.3 4.7 3.3 6.1-.2 1.1-.7 2.4-1.4 3.4 1.9-.2 3.6-.9 4.9-1.8.8.2 1.6.3 2.5.3 5.2 0 9.3-3.7 9.3-8.3S17.2 3.5 12 3.5z" fill="currentColor" stroke="none"/>');
 const icReuse=svgI('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none"/>');
 const icLink=svgI('<path d="M10 14a5 5 0 0 0 7.1 0l2.8-2.8a5 5 0 1 0-7.1-7.1L11.5 5.4"/><path d="M14 10a5 5 0 0 0-7.1 0L4.1 12.8a5 5 0 1 0 7.1 7.1l1.3-1.3"/>');
 const icLang=svgI('<path d="M4 5h9M8.5 3v2c0 4-2.3 7.4-5 9.5M5.5 8.5c1.2 3 3.6 5.6 6.5 7"/><path d="M13 21l4.5-10L22 21M14.8 17h5.4"/>');
 const icDis=svgI('<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15.5h4"/>');
 const icHQ=svgI('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none"/><path d="M17.5 2.8l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" fill="currentColor" stroke="none"/>');
 const icAdult=svgI('<path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16"/>');
 function screenPost(){
  ov.classList.add('postwhite');
  const audRow={everyone:'Everyone can view this post',friends:'Friends can view this post',
   onlyme:'Only you can view this post'}[st.audience];
  const myCity=(me&&me.city)||'';
  const ci=CITIES.findIndex(c=>c.toLowerCase()===String(myCity).toLowerCase());
  const chips=[...new Set([myCity,...(ci>=0?CITIES.slice(ci+1,ci+4):CITIES.slice(0,3))].filter(Boolean))];
  ov.innerHTML=`<div class="uphead posthead"><button class="upback" id="upBack" aria-label="Back">${svgI('<path d="M14.5 5 8 12l6.5 7" stroke-width="2.6"/>')}</button>
   <span style="width:40px"></span></div>
   <div class="upbody postbody">
    <div class="upposttop">
     <div class="grow">
      <textarea id="upCap" maxlength="300" rows="4" placeholder="Add description...">${esc(st.caption)}</textarea>
     </div>
     <button class="upcover" id="upCover">
      ${st.coverUrl?`<img src="${st.coverUrl}" alt="">`:'<span class="upcoveric"></span>'}
      <span class="uppreviewlbl">Preview</span>
      <span class="upcoverlbl">Edit cover</span></button>
    </div>
    <div class="upcapbtns">
      <button class="upmini" id="upHashBtn"># Hashtags</button>
      <button class="upmini" id="upTagBtn">@ Mention</button>
    </div>
    <div id="upTagged">${st.tagged.length?`<div class="upchips">${st.tagged.map(u=>
      `<span class="upchip on">@${esc(u)} <button data-untag="${esc(u)}" aria-label="Remove tag">×</button></span>`).join('')}</div>`:''}</div>
    <div class="postrows">
     <button class="postrow" id="upLocRow"><span class="postic">${icPin}</span>
      <span class="grow"><b>Location <span class="locinfo">i</span></b>${st.location?`<small>${esc(st.location)}</small>`:''}</span>
      <span class="upchev">›</span></button>
     <div class="locchips">${chips.map(c=>
      `<button class="locchip ${st.location===c?'on':''}" data-loc="${esc(c)}">${esc(c)}</button>`).join('')}</div>
     <button class="postrow" id="upAudRow"><span class="postic">${icGlobe}</span>
      <span class="grow"><b>${audRow}</b></span><span class="upchev">›</span></button>
     <div id="upAudOpts" style="display:none">${Object.entries(audLbl).map(([k,l])=>
      `<button class="postrow audopt ${st.audience===k?'on':''}" data-aud="${k}">
       <span class="grow"><b>${l}</b></span><span class="upradio">${st.audience===k?'●':'○'}</span></button>`).join('')}</div>
     <button class="postrow" id="upMoreRow"><span class="postic">${icGear}</span>
      <span class="grow"><b>More options</b></span><span class="upchev">›</span></button>
    </div>
   </div>
   <div class="upfoot postfoot">
    <button class="upbtn draftbtn" id="upDraftBtn">${svgI('<path d="M4 8.5h16M5.5 8.5v9A1.5 1.5 0 0 0 7 19h10a1.5 1.5 0 0 0 1.5-1.5v-9M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v3H4zM10 13h4" stroke-width="2"/>')} Drafts</button>
    <button class="upbtn primary" id="upPost"><span class="postupic">${svgI('<path d="M12 16.5v-9M7.5 11 12 6.5 16.5 11" stroke="#fe2c55" stroke-width="2.6"/>')}</span> Post</button></div>
   <div id="upSheetHost"></div>`;
  const cap=q('#upCap');
  cap.oninput=()=>{st.caption=cap.value};
  q('#upBack').onclick=()=>{ov.classList.remove('postwhite');screenPreview()};
  q('#upCover').onclick=()=>{ov.classList.remove('postwhite');screenCover()};
  q('#upHashBtn').onclick=()=>{cap.focus();
   if(!cap.value.endsWith('#')){cap.value+=(cap.value&&!cap.value.endsWith(' ')?' ':'')+'#';cap.oninput()}};
  qa('[data-untag]').forEach(b=>b.onclick=()=>{st.tagged=st.tagged.filter(u=>u!==b.dataset.untag);screenPost()});
  q('#upTagBtn').onclick=()=>{ov.classList.remove('postwhite');screenTag()};
  qa('[data-loc]').forEach(b=>b.onclick=()=>{
   st.location=st.location===b.dataset.loc?'':b.dataset.loc;screenPost()});
  q('#upLocRow').onclick=locationSheet;
  q('#upAudRow').onclick=()=>{const o=q('#upAudOpts');
   o.style.display=o.style.display==='none'?'block':'none'};
  qa('[data-aud]').forEach(b=>b.onclick=()=>{st.audience=b.dataset.aud;screenPost()});
  q('#upMoreRow').onclick=()=>moreOptionsSheet();
  q('#upDraftBtn').onclick=()=>saveDraft(null);
  q('#upPost').onclick=doPost;
 }
 function postSheet(inner){
  const host=q('#upSheetHost');if(!host)return null;
  host.innerHTML=`<div class="postsheetwrap" id="postSheetWrap">
   <div class="postsheet">${inner}</div></div>`;
  const wrap=q('#postSheetWrap');
  wrap.onclick=e=>{if(e.target===wrap)closePostSheet()};
  return wrap;
 }
 function closePostSheet(){const h=q('#upSheetHost');if(h)h.innerHTML=''}
 function sheetHead(title,back){
  return `<div class="postsheethead">${back?'<button class="psback" id="psBack" aria-label="Back">‹</button>':'<span style="width:34px"></span>'}
   <b>${title}</b><button class="psx" id="psX" aria-label="Close">✕</button></div>`}
 function wireSheetHead(backFn){
  const x=q('#psX');if(x)x.onclick=closePostSheet;
  const b=q('#psBack');if(b)b.onclick=backFn||(()=>moreOptionsSheet());
 }
 function locationSheet(){
  postSheet(`${sheetHead('Location',true)}
   <div class="psbody">
    <input id="locQ" class="locsearch" placeholder="Search or type a place" value="${esc(st.location)}">
    <div id="locList"></div>
    ${st.location?'<button class="postrow" id="locRemove"><span class="grow"><b>Remove location</b></span></button>':''}
   </div>`);
  wireSheetHead(()=>closePostSheet());
  const renderList=()=>{
   const query=q('#locQ').value.trim();
   const list=CITIES.filter(c=>!query||c.toLowerCase().includes(query.toLowerCase())).slice(0,30);
   q('#locList').innerHTML=
    (query&&!CITIES.some(c=>c.toLowerCase()===query.toLowerCase())
     ?`<button class="postrow" data-locpick="${esc(query)}"><span class="postic">${icPin}</span><span class="grow"><b>${esc(query)}</b></span></button>`:'')
    +list.map(c=>`<button class="postrow" data-locpick="${esc(c)}">
      <span class="postic">${icPin}</span><span class="grow"><b>${esc(c)}</b></span>
      ${st.location===c?'<span class="upradio">●</span>':''}</button>`).join('');
   qa('[data-locpick]').forEach(b=>b.onclick=()=>{
    st.location=b.dataset.locpick;closePostSheet();screenPost()});
  };
  q('#locQ').oninput=renderList;renderList();
  const rm=q('#locRemove');if(rm)rm.onclick=()=>{st.location='';closePostSheet();screenPost()};
 }
 function moreOptionsSheet(){
  const tog=(id,icon,label,sub,on)=>`<div class="postrow togrow">
   <span class="postic">${icon}</span>
   <span class="grow"><b>${label}</b>${sub?`<small>${sub}</small>`:''}</span>
   <button class="upswitch cyan ${on?'on':''}" id="${id}" role="switch" aria-checked="${on}"><span></span></button></div>`;
  const disLbl={ai:'AI-generated content',paid:'Paid promotion'}[st.disclosure]||'';
  postSheet(`${sheetHead('More options')}
   <div class="psbody">
    <div class="pssect">Privacy settings</div>
    <div class="pscard">
     ${tog('moComments',icCmt,'Allow comments','',st.comments)}
     ${tog('moReuse',icReuse,'Allow reuse of content','Repost and download',st.reuse)}
    </div>
    <div class="pssect">Advanced settings</div>
    <div class="pscard">
     <button class="postrow" id="moLink"><span class="postic">${icLink}</span>
      <span class="grow"><b>Add link</b>${st.link?`<small>${esc(st.link)}</small>`:''}</span>
      <span class="upchev">›</span></button>
     <button class="postrow" id="moLang"><span class="postic">${icLang}</span>
      <span class="grow"><b>Select video language</b></span>
      <span class="psval">${esc(vidLangName(st.language))}</span><span class="upchev">›</span></button>
     <button class="postrow" id="moDis"><span class="postic">${icDis}</span>
      <span class="grow"><b>Content disclosure and ads</b>${disLbl?`<small>${disLbl}</small>`:''}</span>
      <span class="upchev">›</span></button>
     ${tog('moHQ',icHQ,'Allow high-quality uploads','Higher quality videos may take longer to upload',st.highQuality)}
     ${tog('moAdult',icAdult,'Audience controls','This video will be labelled 18+. Age is not checked.',st.adult)}
    </div>
   </div>`);
  wireSheetHead();
  const wireTog=(id,key)=>{q('#'+id).onclick=e=>{st[key]=!st[key];
   e.currentTarget.classList.toggle('on',st[key]);
   e.currentTarget.setAttribute('aria-checked',st[key])}};
  wireTog('moComments','comments');wireTog('moReuse','reuse');
  wireTog('moHQ','highQuality');wireTog('moAdult','adult');
  q('#moLink').onclick=linkSheet;
  q('#moLang').onclick=langSheet;
  q('#moDis').onclick=disclosureSheet;
 }
 function linkSheet(){
  postSheet(`${sheetHead('Add link',true)}
   <div class="psbody">
    <input id="linkIn" class="locsearch" placeholder="Paste a link, e.g. youtube.com/..." value="${esc(st.link)}">
    <p class="psnote">The link will show on your video. Anyone who taps it will open it.</p>
    <button class="upbtn primary pssave" id="linkSave">Save</button>
    ${st.link?'<button class="postrow" id="linkRemove"><span class="grow"><b>Remove link</b></span></button>':''}
   </div>`);
  wireSheetHead();
  q('#linkSave').onclick=()=>{
   let v=q('#linkIn').value.trim();
   if(v&&!/^https?:\/\//i.test(v))v='https://'+v;
   if(v){try{const u=new URL(v);if(!u.hostname.includes('.'))throw 0}
    catch(e){return toast('This link does not look right')}}
   st.link=v;moreOptionsSheet()};
  const rm=q('#linkRemove');if(rm)rm.onclick=()=>{st.link='';moreOptionsSheet()};
 }
 function langSheet(){
  postSheet(`${sheetHead('Select video language',true)}
   <div class="psbody"><div class="pscard">
   ${VID_LANGS.map(([c,n])=>`<button class="postrow" data-lang="${c}">
     <span class="grow"><b>${n}</b></span>
     <span class="upradio">${st.language===c?'●':'○'}</span></button>`).join('')}
   </div></div>`);
  wireSheetHead();
  qa('[data-lang]').forEach(b=>b.onclick=()=>{st.language=b.dataset.lang;moreOptionsSheet()});
 }
 function disclosureSheet(){
  const opts=[['','None'],['ai','AI-generated content'],['paid','Paid promotion']];
  postSheet(`${sheetHead('Content disclosure and ads',true)}
   <div class="psbody">
    <p class="psnote">If this video is made with AI or is a paid promotion, choose a label. It will show on your video.</p>
    <div class="pscard">
    ${opts.map(([k,n])=>`<button class="postrow" data-dis="${k}">
      <span class="grow"><b>${n}</b></span>
      <span class="upradio">${st.disclosure===k?'●':'○'}</span></button>`).join('')}
    </div></div>`);
  wireSheetHead();
  qa('[data-dis]').forEach(b=>b.onclick=()=>{st.disclosure=b.dataset.dis;moreOptionsSheet()});
 }
 /* ---- Cover choose ---- */
 function screenCover(from){
  ov.innerHTML=`<div class="upprev">
   <video id="upCovVid" src="${st.url}" playsinline muted preload="auto"></video>
   <div class="upprevgrad"></div>
   <div class="uphead over"><button class="upicon" id="upBack">‹</button>
    <div class="uptitle">Cover chuno</div><span style="width:40px"></span></div>
   <div class="upprevbot">
    <p class="upcovertip">Slider ghumao, jo frame pasand aaye wohi cover hoga</p>
    <input id="upCovRange" class="upcovrange" type="range" min="${st.trimS}" max="${st.trimE}" step="0.1" value="${st.coverAt??st.trimS}">
    <div class="upbtnrow"><button class="upbtn primary" id="upCovDone">Ye cover rakho </button></div>
   </div></div>`;
  const v=q('#upCovVid');
  v.onloadedmetadata=()=>{try{v.currentTime=st.coverAt??st.trimS}catch(e){}};
  q('#upCovRange').oninput=e=>{try{v.currentTime=parseFloat(e.target.value)}catch(err){}};
  q('#upBack').onclick=()=>from==='preview'?screenPreview():screenPost();
  q('#upCovDone').onclick=async()=>{await captureCover(v,parseFloat(q('#upCovRange').value));from==='preview'?screenPreview():screenPost()};
 }
 /* ---- Tag people ---- */
 function screenTag(){
  const people=Object.values(profiles).filter(p=>p.id!==me.id&&!blocks.includes(p.id));
  ov.innerHTML=`<div class="uphead"><button class="upicon" id="upBack">‹</button>
   <div class="uptitle">Dost tag karo</div>
   <button class="updone" id="upTagDone">Done</button></div>
   <div class="upbody">
    <input id="upTagQ" class="upsearch" placeholder="Naam ya @username dhundo…">
    <div id="upTagList"></div></div>`;
  const renderList=()=>{
   const query=q('#upTagQ').value.trim().toLowerCase();
   const list=people.filter(p=>!query||(p.name+' '+p.username).toLowerCase().includes(query));
   q('#upTagList').innerHTML=list.length?list.map(p=>`
    <button class="uprow btnrow uptagrow ${st.tagged.includes(p.username)?'on':''}" data-taguser="${esc(p.username)}">
     ${av(p)}<div class="grow"><b>${esc(p.name||'User')}</b><small>@${esc(p.username||'')}</small></div>
     <span class="upcheck2">${st.tagged.includes(p.username)?'':''}</span></button>`).join('')
    :'<p class="upnote">Koi banda nahi mila.</p>';
   qa('[data-taguser]').forEach(b=>b.onclick=()=>{const u=b.dataset.taguser;
    st.tagged=st.tagged.includes(u)?st.tagged.filter(x=>x!==u):[...st.tagged,u];renderList()});
  };
  q('#upTagQ').oninput=renderList;renderList();
  q('#upBack').onclick=screenPost;q('#upTagDone').onclick=screenPost;
 }
 /* ---- Post: v99 asal video direct upload, koi conversion nahi.
    Cut select kiya ho to file asal hi jati hai, chalne wala hissa
    s/e se bandha rehta hai — awaaz/lips ka waqt bilkul asal jaisa. ---- */
 async function doPost(){
  if(st.busy)return;
  if(await mediaBlocked(st.file,true))return toast(' Ye video nahi bhej sakte');
  st.busy=true;ov.classList.remove('postwhite');
  const token=makeCancelToken();st.token=token;
  const hashtags=(st.caption.match(/#[\w\u0600-\u06FF]+/g)||[]).join(' ');
  let caption=st.caption.replace(/#[\w\u0600-\u06FF]+/g,'').replace(/\s+/g,' ').trim();
  st.tagged.forEach(u=>{if(!caption.includes('@'+u))caption=(caption+' @'+u).trim()});
  ov.innerHTML=`<div class="upbody upprogress">
    <button class="upcancelx" id="upCancel" aria-label="Upload cancel karo">✕</button>
    ${st.coverUrl?`<img class="upprogcover" src="${st.coverUrl}" alt="">`:''}
    <div class="upring2" id="upRing" style="--p:0"><i id="upProgPct">0%</i></div></div>`;
  q('#upCancel').onclick=()=>token.cancel();
  const setProg=p=>{const r=q('#upRing'),pc=q('#upProgPct');
   if(r)r.style.setProperty('--p',p);if(pc)pc.textContent=p+'%'};
  try{
   let f=st.file,converted=false; /* HQ on = asal file, jaisi hai waisi */
   if(!st.highQuality){
    const conv=await convertStandard(st,token,p=>setProg(Math.round(p*0.5)));
    if(token.cancelled){st.busy=false;shadeDone('vidpost');screenPost();return}
    if(conv){f=conv;converted=true}
    else toast('Standard quality is not supported on this phone, posting in high quality');
   }
   if(!/\.(mp4|webm|mov|m4v)$/i.test(f.name||'')){
    const ext=(f.type||'').includes('webm')?'webm':'mp4';
    f=new File([f],'gupshup-video.'+ext,{type:f.type||'video/mp4'})}
   let url=await uploadWithProgress(f,'video-',
    p=>setProg(converted?50+Math.round(p*0.5):p),'Video upload ho rahi hai',{id:'vidpost',token});
   if(token.cancelled){st.busy=false;shadeDone('vidpost');screenPost();return}
   if(!url)throw new Error('upload');
   const trimmed=!converted&&st.dur>0&&(st.trimS>0.05||st.trimE<st.dur-0.05);
   if(trimmed)url+='#s='+st.trimS.toFixed(1)+'&e='+st.trimE.toFixed(1);
   let cover_url=null;
   if(st.coverBlob)
    cover_url=await uploadPhoto(new File([st.coverBlob],'cover.jpg',{type:'image/jpeg'}),'cover-');
   if(token.cancelled){st.busy=false;
    const paths=[storagePathOf(url),storagePathOf(cover_url)].filter(Boolean);
    if(paths.length)try{await sb.storage.from('gupshup').remove(paths)}catch(e){}
    screenPost();return}
   const meta={location:st.location,link:st.link,language:st.language,
    disclosure:st.disclosure,reuse:st.reuse,highQuality:st.highQuality,adult:st.adult,
   ovText:st.ovText,ovSticker:st.ovSticker,filter:st.filter,speed:st.speed||1};
   const base={user_id:me.id,video_url:url,caption,hashtags,audience:st.audience,
    comments_on:st.comments,duration:Math.round(st.trimE-st.trimS)};
   let ins=(st.ovText||st.ovSticker||st.filter||(st.speed&&st.speed!==1))?{error:true}
    :await sb.from('videos').insert({...base,cover_url,
    allow_duet:st.reuse,allow_stitch:st.reuse,tagged:st.tagged.join(' '),
    location:meta.location||null,link_url:meta.link||null,language:meta.language||null,
    disclosure:meta.disclosure||null,allow_reuse:meta.reuse,
    high_quality:meta.highQuality,adult_only:meta.adult});
   if(ins.error) /* columns abhi nahi bane (SQL baaki) — meta caption mein chhupa kar */
    ins=await sb.from('videos').insert({...base,cover_url,
     allow_duet:st.reuse,allow_stitch:st.reuse,tagged:st.tagged.join(' '),
     caption:caption+vMetaToken(meta)});
   if(ins.error)ins=await sb.from('videos').insert(
    {...base,caption:caption+vMetaToken(meta)});
   if(ins.error){
    const paths=[storagePathOf(url),storagePathOf(cover_url)].filter(Boolean);
    if(paths.length)try{await sb.storage.from('gupshup').remove(paths)}catch(e){}
    throw ins.error;
   }
   if(st.draftId)await draftDel(st.draftId);
   st.busy=false;close();feedLoaded=false;feedMode='foryou';feedQ='';tab='videos';view=null;
   toast('Video post ho gayi ');renderVideos();
  }catch(e){st.busy=false;shadeDone('vidpost');
   if(!token.cancelled)toast('Video post nahi hui, dobara try karo');screenPost()}
 }
 if(picked instanceof File)setFile(picked);
 else if(draft&&draft.file)setFile(draft.file);
 else{ov.remove();pickVideoDirect()}
}

/* ---------- status tab (v14: GupShup style, sirf video, sab ko, 24 ghante) ---------- */
function seenSet(){try{return new Set(JSON.parse(localStorage.getItem('gupshup_seen_status')||'[]'))}catch{return new Set()}}
const STATUS_MS=864e5; /* 24 ghante */
function statusFresh(s){return Date.now()-new Date(s.created_at).getTime()<STATUS_MS}
function agoRoman(ts){const m=Math.floor((Date.now()-new Date(ts).getTime())/6e4);
 if(LANG!=='ur'){if(m<1)return 'Just now';if(m<60)return m+(m===1?' minute ago':' minutes ago');
  const hh=Math.floor(m/60);if(hh<24)return hh+(hh===1?' hour ago':' hours ago');
  return 'Yesterday'}
 if(m<1)return 'abhi abhi';if(m<60)return m+' minute pehle';
 const h=Math.floor(m/60);if(h<24)return h+(h===1?' ghanta pehle':' ghante pehle');
 return 'kal';}
function statusTimeLabel(ts){const dt=new Date(ts),now=new Date();
 const sameDay=dt.toDateString()===now.toDateString();
 const yest=new Date(now-864e5).toDateString()===dt.toDateString();
 if(LANG!=='ur'){const m=Math.floor((now-dt)/6e4);
  if(m<1)return 'Just now';if(m<60)return m+(m===1?' minute ago':' minutes ago');
  const hh=Math.floor(m/60);if(hh<24)return hh+(hh===1?' hour ago':' hours ago');
  return (yest?'Yesterday':dt.toLocaleDateString('en-GB',{day:'numeric',month:'short'}))+', '+time(ts)}
 return agoRoman(ts)+' · '+time(ts)}
function remainRoman(s){const left=new Date(s.created_at).getTime()+STATUS_MS-Date.now();
 const h=Math.floor(left/36e5),m=Math.floor(left%36e5/6e4);
 if(LANG!=='ur'){if(left<=0)return 'ending soon';
  if(h>=1)return h+(h===1?' hour ':' hours ')+(m?m+(m===1?' minute ':' minutes '):'')+'left';
  return Math.max(1,m)+(Math.max(1,m)===1?' minute left':' minutes left')}
 if(left<=0)return 'khatam honay wala hai';
 if(h>=1)return h+(h===1?' ghanta ':' ghante ')+(m?m+' minute ':'')+'baqi';
 return Math.max(1,m)+' minute baqi';}
function myStatuses(){return [...statuses.filter(s=>s.user_id===me.id&&statusFresh(s)),...pendingStatuses]
 .sort((a,b)=>new Date(a.created_at)-new Date(b.created_at))}
function likesFor(id){return statusLikes.filter(x=>x.status_id===id)
 .sort((a,b)=>new Date(b.created_at)-new Date(a.created_at))}
function iLiked(id){return statusLikes.some(x=>x.status_id===id&&x.user_id===me.id)}
/* v39: naye likes ka badge — jo like abhi dekha nahi, woh ginna hai */
const likeKey=x=>x.status_id+':'+x.user_id;
function myLikeRows(){const ids=new Set(statuses.filter(x=>x.user_id===me.id).map(x=>x.id));
 return statusLikes.filter(x=>ids.has(x.status_id)&&x.user_id!==me.id)
  .sort((a,b)=>new Date(b.created_at)-new Date(a.created_at))}
function seenLikeKeys(){try{return new Set(JSON.parse(localStorage.getItem('gupshup_likes_seen_'+me.id)||'[]'))}catch(e){return new Set()}}
function unseenLikes(){const seen=seenLikeKeys();return myLikeRows().filter(x=>!seen.has(likeKey(x)))}
function markLikesSeen(){const seen=seenLikeKeys();myLikeRows().forEach(x=>seen.add(likeKey(x)));
 localStorage.setItem('gupshup_likes_seen_'+me.id,JSON.stringify([...seen].slice(-300)));
 refreshLikeBadge()}
function refreshLikeBadge(){const n=me?unseenLikes().length:0;
 document.querySelectorAll('.likebadge').forEach(b=>{
  b.textContent=n?'❤️'+n:'';b.style.display=n?'inline-grid':'none'})}
function showMyLikes(){ /* saare likes ki list, upar prominent — khulte hi badge clear */
 const rows=myLikeRows();markLikesSeen();
 const personRow=x=>{const vp=profiles[x.user_id];
  return `<div class="row" style="margin:0 0 8px;width:100%">${av(vp)}<div class="grow">
   <div class="name">${esc(vp?.name||'User')}</div>
   <div class="preview">@${esc(vp?.username||'')} · ${agoRoman(x.created_at)}</div></div>
   <span style="font-size:20px"></span></div>`};
 sheet(`<h3> ${rows.length} likes tumhare status par</h3>
 ${rows.length?rows.map(personRow).join(''):'<p class="small muted">Abhi kisi ne like nahi kiya.</p>'}
 <button class="btn ghost" id="lkClose" style="margin-top:12px">Band Karo</button>`,
 ()=>{$('#lkClose').onclick=closeSheet});}
function eyeBtnHtml(id){const vs=viewsFor(id),vv=viewsOk?vs.length:0;
 const first=vs.length?profiles[vs[vs.length-1].viewer_id]:null;
 return `${first?`<span class="veyedp">${av(first,'xs')}</span>`:''}<span>${vv} ${vv===1?'view':'views'}</span>`}
function viewsFor(id){return statusViews.filter(x=>x.status_id===id)
 .sort((a,b)=>new Date(b.viewed_at)-new Date(a.viewed_at))}
function storagePathOf(url){try{const u=new URL((url||'').split('#')[0]);
 const m=u.pathname.match(/\/object\/public\/gupshup\/(.+)$/);
 return m?decodeURIComponent(m[1]):null}catch(e){return null}}
/* Delete hue message ki photo/video/voice file bhi storage se saaf karo,
   warna file 1 GB mein pari rehti hai aur purana link bhi chalta rehta hai */
async function removeMsgMedia(rows){
 const paths=[...new Set((rows||[]).map(r=>{const md=msgMedia(r.body);
  return md?storagePathOf(md.url):null}).filter(Boolean))];
 if(paths.length)try{await sb.storage.from('gupshup').remove(paths)}catch(e){}}
async function deleteStatusRow(s){
 if(s.pending){if(s.token)s.token.cancel();shadeDone(s.id);pendingStatuses=pendingStatuses.filter(x=>x.id!==s.id);return true}
 const path=storagePathOf(s.image_url);
 const musicPath=storagePathOf(statusMeta(s).ov?.m||'');
 /* Direct delete: UI se foran hatao, DB/storage peeche saaf ho */
 statuses=statuses.filter(x=>x.id!==s.id);
 statusLikes=statusLikes.filter(x=>x.status_id!==s.id);
 statusViews=statusViews.filter(x=>x.status_id!==s.id);
 if(statusBlobCache.has(s.id)){URL.revokeObjectURL(statusBlobCache.get(s.id));statusBlobCache.delete(s.id)}
 const{error}=await sb.from('statuses').delete().eq('id',s.id);
 if(error){toast(error.message);await loadAll();render();return false}
 const paths=[path,musicPath].filter(Boolean);
 if(paths.length)try{await sb.storage.from('gupshup').remove(paths)}catch(e){}
 return true}
function confirmSheet(title,body,yesLabel,onYes){
 sheet(`<h3>${title}</h3><p class="small muted" style="line-height:1.6">${body}</p>
 <button class="btn danger" id="cfYes" style="margin-top:14px">${yesLabel}</button>
 <button class="btn ghost" id="cfNo" style="margin-top:10px">Nahi, rehne do</button>`,()=>{
  $('#cfNo').onclick=closeSheet;
  $('#cfYes').onclick=async()=>{closeSheet();await onYes()}})}
/* Sab logged-in logon ke status (dost hona lazmi nahi) — privacy setting ka ehtaram phir bhi */
function statusGroups(){const by={};
 statuses.filter(s=>s.user_id!==me.id&&statusFresh(s)&&profiles[s.user_id]&&!blocks.includes(s.user_id)&&!blockedBy.includes(s.user_id)
  &&canSee(profiles[s.user_id],'status')).forEach(s=>{(by[s.user_id]??=[]).push(s)});
 const entries=Object.entries(by).map(([uid,l])=>[uid,l.sort((a,b)=>new Date(a.created_at)-new Date(b.created_at))]);
 entries.sort((a,b)=>new Date(b[1][b[1].length-1].created_at)-new Date(a[1][a[1].length-1].created_at));
 return entries;}
/* GupShup wala kata hua (segmented) ring: hara = nahi dekha, grey = dekh liya */
function segRing(p,list,seen,own=false){
 const n=Math.max(1,list.length),gap=n>1?5:0,stops=[];
 for(let i=0;i<n;i++){const a=i*360/n,b=(i+1)*360/n;
  const c=(own||!seen.has(list[i].id))?'#25e065':'#4d6a86';
  stops.push(`${c} ${(a+gap/2).toFixed(1)}deg ${(b-gap/2).toFixed(1)}deg`);
  if(gap)stops.push(`transparent ${(b-gap/2).toFixed(1)}deg ${(b+gap/2).toFixed(1)}deg`);}
 return `<span class="segring" style="background:conic-gradient(from -90deg,${stops.join(',')})">${av(p)}</span>`;}
function statusThumb(s){const meta=statusMeta(s);
 if(isVideoStatus(s))return `<span class="stthumb"><video muted playsinline preload="metadata" src="${esc(statusBaseUrl(s))}#t=${(meta.s+0.1).toFixed(1)}"></video><span class="stplay">▶</span><span class="stdur">${fmtDur(meta.e-meta.s||meta.d)}</span></span>`;
 if(s.image_url)return `<span class="stthumb"><img src="${esc(s.image_url)}" alt=""></span>`;
 return `<span class="stthumb txt">${esc((s.text||'').slice(0,18))}</span>`;}
function openStatus(uid){
 const list=uid===me.id?myStatuses()
  :statuses.filter(s=>s.user_id===uid&&statusFresh(s)).sort((a,b)=>new Date(a.created_at)-new Date(b.created_at));
 if(!list.length)return;
 const seen=seenSet();let start=list.findIndex(s=>!seen.has(s.id));if(start<0)start=0;
 statusViewer(uid,list,uid===me.id?0:start);}
function myStatusMenu(){
 const mine=myStatuses();if(!mine.length)return addStatusSheet();
 const totV=new Set(statusViews.filter(v=>mine.some(x=>x.id===v.status_id)).map(v=>v.viewer_id)).size;
 const totL=statusLikes.filter(x=>mine.some(s=>s.id===x.status_id)).length;
 sheet(`<h3>My Status</h3>
 <p class="small muted" style="margin:-6px 0 10px">${viewsOk?totV:0} Views · ${likesOk?totL:0} Likes</p>
 ${mine.map((st,i)=>`<div class="row" style="margin:0 0 8px;width:100%">${statusThumb(st)}
  <div class="grow"><div class="name">Video ${i+1} · ${agoRoman(st.created_at)}</div>
  <div class="preview">${viewsFor(st.id).length} Views · ${likesFor(st.id).length} Likes</div></div>
  <button class="btn sm danger" data-delst="${st.id}" aria-label="Delete">Delete</button></div>`).join('')}
 <button class="setrow" id="msLikes"><span class="grow"><div class="t">❤️ Likes</div><div class="d">${totL} likes</div></span><span class="chev">›</span></button>
 <button class="setrow" id="msPriv"><span class="grow"><div class="t">Status privacy</div><div class="d">${esc(audienceLabel(statusAudienceOf(me)))}</div></span><span class="chev">›</span></button>
 <button class="setrow" id="msView"><span class="grow"><div class="t">▶ View</div></span><span class="chev">›</span></button>
 <button class="setrow" id="msAdd"><span class="grow"><div class="t"> Add status</div></span><span class="chev">›</span></button>
 <button class="setrow" id="msDel"><span class="grow"><div class="t" style="color:#ff8fa0"> Delete all</div></span><span class="chev">›</span></button>`,()=>{
  document.querySelectorAll('[data-delst]').forEach(b=>b.onclick=async()=>{
   const st=mine.find(x=>x.id===b.dataset.delst);if(!st)return;
   b.disabled=true;
   if(await deleteStatusRow(st)){toast('Status delete ho gaya ');
    if(myStatuses().length)myStatusMenu();else{closeSheet();render()}}});
  $('#msLikes').onclick=()=>showMyLikes();
  $('#msPriv').onclick=()=>statusAudienceSheet(()=>render());
  $('#msView').onclick=()=>{closeSheet();openStatus(me.id)};
  $('#msAdd').onclick=()=>{closeSheet();addStatusSheet()};
  $('#msDel').onclick=()=>confirmSheet(' Saare status delete karo?',
   mine.length+' videos hat jayengi, sab ke liye. Wapas nahi aayengi.','Haan, saare delete karo',async()=>{
   for(const st of [...mine])await deleteStatusRow(st);
   await loadAll();render();toast('Saare status delete ho gaye ')});});}
function renderStatus(){
 const mine=myStatuses(),seen=seenSet(),entries=statusGroups();
 const fresh=entries.filter(([,l])=>!l.every(s=>seen.has(s.id)));
 const old=entries.filter(([,l])=>l.every(s=>seen.has(s.id)));
 const myViewers=viewsOk?new Set(statusViews.filter(v=>mine.some(s=>s.id===v.status_id)).map(v=>v.viewer_id)).size:0;
 const myLikes=statusLikes.filter(x=>mine.some(s=>s.id===x.status_id)).length;
 const newLikes=unseenLikes().length;
 const likerNames=[...new Set(myLikeRows().map(x=>profiles[x.user_id]?.name).filter(Boolean))].slice(0,3);
 const row=([uid,list])=>{const p=profiles[uid];if(!p)return '';
  const latest=list[list.length-1];
  return `<button class="warow" data-view="${uid}">${segRing(p,list,seen)}
   <span class="grow"><span class="waname">${esc(p.name)}</span>
   <span class="wasub">${agoRoman(latest.created_at)}</span></span>
   ${statusThumb(latest)}</button>`;};
 const myAud=statusAudienceOf(me);
 shell(` <div class="sthead"><h2>Status</h2><span class="stheadbtns">
  <button class="stheadadd" id="stHeadAdd" aria-label="Add status">${ic('video',24)}</button>
  <button class="wadots" id="stDots" aria-label="Menu">${ic('dots',22)}</button></span></div>
 <div class="warow mine">
  <button class="wamain" id="myStatus">${mine.length?segRing(me,mine,seen,true)
    :`<span class="stwrap"><span class="segring plain">${av(me)}</span><span class="plus">+</span></span>`}
   <span class="grow"><span class="waname">My Status</span>
   <span class="wasub">${mine.length
     ?agoRoman(mine[mine.length-1].created_at)+' · '+myViewers+' Views · '+myLikes+' Likes'
     :'Tap to add status update'}</span></span>
   ${pendingStatuses.length?`<span class="pendring" id="pendRing" style="--p:${pendingStatuses[0].progress||0}"><i>${pendingStatuses[0].progress||0}%</i></span>`:''}</button>
   ${pendingStatuses.length?`<button class="pendcancel" id="pendCancel" aria-label="Status upload cancel karo">✕</button>`:''}
  ${mine.length?`<button class="waplus" id="myStatusAdd" aria-label="Nayi video lagao">+</button>
  <button class="wadots" id="myStatusMenu" aria-label="Menu">${ic('dots',22)}</button>`:''}
 </div>
 ${fresh.length?'<div class="secttl wa">Recent updates</div>'+fresh.map(row).join(''):''}
 ${old.length?'<div class="secttl wa">Viewed updates</div>'+old.map(row).join(''):''}
 ${!entries.length?'<p class="stnote">No recent updates</p>':''}`,
 `<button class="fab" id="fabStatus" aria-label="Add status">${ic('video',26)}</button>`);
 let longPressed=false,pressT=null;
 const myBtn=$('#myStatus');
 myBtn.onclick=()=>{if(longPressed){longPressed=false;return}
  mine.length?openStatus(me.id):addStatusSheet()};
 myBtn.onpointerdown=()=>{if(!mine.length)return;
  pressT=setTimeout(()=>{longPressed=true;myStatusMenu()},550)};
 ['pointerup','pointerleave','pointercancel'].forEach(ev=>myBtn.addEventListener(ev,()=>clearTimeout(pressT)));
 const pc=$('#pendCancel');if(pc)pc.onclick=e=>{e.stopPropagation();
  const pd=pendingStatuses[0];if(pd&&pd.token)pd.token.cancel();
  pendingStatuses=pendingStatuses.filter(x=>x!==pd);shadeDone(pd&&pd.id);render()};
 const addBtn=$('#myStatusAdd');if(addBtn)addBtn.onclick=()=>addStatusSheet();
 const menuBtn=$('#myStatusMenu');if(menuBtn)menuBtn.onclick=myStatusMenu;
 $('#stHeadAdd').onclick=()=>addStatusSheet();
 $('#stDots').onclick=()=>sheet(`<h3>Status</h3>
  <button class="setrow" id="stPriv"><span class="grow"><div class="t">Status privacy</div><div class="d">${esc(audienceLabel(myAud))}</div></span><span class="chev">›</span></button>
  ${mine.length?'<button class="setrow" id="stMine"><span class="grow"><div class="t">My Status</div></span><span class="chev">›</span></button>':''}`,()=>{
  $('#stPriv').onclick=()=>statusAudienceSheet(()=>renderStatus());
  const sm=$('#stMine');if(sm)sm.onclick=myStatusMenu;});
 $('#fabStatus').onclick=()=>addStatusSheet();
 document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>openStatus(b.dataset.view));
}
/* v110: media editor Ali ki WhatsApp screenshots jaisa — oopar X,
   download, HD, sticker, Aa, pencil; draw/text/sticker modes asal
   kaam karte hain. Overlay URL hash ov= mein save hota hai, video
   file asal direct rehti hai (conversion nahi, lips/awaaz asal). */
function ovEncode(ov){
 if(!ov||(!(ov.i&&ov.i.length)&&!ov.m&&!ov.mute))return '';
 try{return btoa(unescape(encodeURIComponent(JSON.stringify(ov))))
  .replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}catch(e){return ''}}
function ovDecode(hash){
 try{const q=new URLSearchParams(hash||'');const v=q.get('ov');if(!v)return null;
  const j=JSON.parse(decodeURIComponent(escape(atob(v.replace(/-/g,'+').replace(/_/g,'/')))));
  return j&&typeof j==='object'?j:null}catch(e){return null}}
const ED_FONTS=[
 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif',
 'Georgia,"Times New Roman",serif',
 '"Comic Sans MS","Chalkboard SE",cursive',
 'Impact,"Arial Black",sans-serif',
 '"Courier New",monospace',
 '"Trebuchet MS",Verdana,sans-serif',
 '"Palatino Linotype",Palatino,serif',
 'Verdana,Geneva,sans-serif'];
function edShapeSvg(name,color){
 const c=esc(color||'#00e676'),f='fill="none" stroke="'+c+'" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"';
 const paths={
  arrow:'<path d="M14 86 L78 22 M48 18 L80 18 L80 50" '+f+'/>',
  circle:'<circle cx="50" cy="50" r="38" '+f+'/>',
  square:'<rect x="14" y="14" width="72" height="72" '+f+'/>',
  thought:'<path d="M30 62 a16 14 0 1 1 6-27 a20 16 0 1 1 22-8 a17 15 0 1 1 12 24 a15 13 0 1 1-8 20 a16 13 0 1 1-32-9z" fill="#fff8dc" stroke="'+c+'" stroke-width="5"/><circle cx="34" cy="86" r="5" fill="#fff8dc" stroke="'+c+'" stroke-width="4"/><circle cx="24" cy="95" r="3" fill="#fff8dc" stroke="'+c+'" stroke-width="3"/>',
  speech:'<path d="M14 22 h72 a8 8 0 0 1 8 8 v34 a8 8 0 0 1-8 8 H48 L28 90 V72 H14 a8 8 0 0 1-8-8 V30 a8 8 0 0 1 8-8z" fill="#fff8dc" stroke="'+c+'" stroke-width="5" transform="translate(-2,-4) scale(.98)"/>',
  rectspeech:'<path d="M10 16 h80 v52 H42 L22 90 V68 H10z" fill="#fff8dc" stroke="'+c+'" stroke-width="5" stroke-linejoin="round"/>'};
 return '<svg viewBox="0 0 100 100" style="width:100%;height:100%;display:block">'+(paths[name]||paths.circle)+'</svg>'}
function edClockSvg(tm){
 const m=/(\d+):(\d+)/.exec(tm||'');let h=m?+m[1]%12:9,mi=m?+m[2]:8;
 const ha=(h+mi/60)*30-90,ma=mi*6-90,sa=ma+120;
 const hand=(a,len,w,col)=>'<line x1="50" y1="50" x2="'+(50+len*Math.cos(a*Math.PI/180)).toFixed(1)+'" y2="'+(50+len*Math.sin(a*Math.PI/180)).toFixed(1)+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round"/>';
 let nums='';[12,3,6,9].forEach(n=>{const a=n*30-90;
  nums+='<text x="'+(50+36*Math.cos(a*Math.PI/180)).toFixed(1)+'" y="'+(54+36*Math.sin(a*Math.PI/180)).toFixed(1)+'" font-size="13" font-weight="700" text-anchor="middle" fill="#111">'+n+'</text>'});
 return '<svg viewBox="0 0 100 100" style="width:100%;height:100%;display:block"><circle cx="50" cy="50" r="47" fill="#fff"/>'+nums
  +hand(ha,24,5,'#111')+hand(ma,34,4,'#111')+hand(sa,38,2,'#e33')
  +'<circle cx="50" cy="50" r="4" fill="#e33"/></svg>'}
function ovItemInner(it){
 if(it.t==='h')return edShapeSvg(it.v,it.c);
 if(it.t==='c'&&it.kind==='clock')return edClockSvg(it.tm);
 if(it.t==='c')return '<span class="ovpill">'+esc(it.v||'')+'</span>';
 return esc(it.v||'')}
function ovItemStyle(it){
 const s=it.s||(it.t==='s'?46:it.t==='x'?28:90);
 let st='left:'+it.x+'%;top:'+it.y+'%;';
 if(it.t==='h'||(it.t==='c'&&it.kind==='clock'))
  st+='width:'+(s/4)+'cqw;height:'+(s/4)+'cqw;';
 else st+='font-size:'+(s/4)+'cqw;';
 if(it.t==='x'){st+='color:'+esc(it.c||'#fff')+';font-family:'+(ED_FONTS[it.f||0]||ED_FONTS[0])
  +';text-align:'+(it.a||'center')+';';
  if(it.bg)st+='background:rgba(0,0,0,.72);padding:.12em .45em;border-radius:.28em;'}
 if(it.t==='c'&&it.kind!=='clock')st+='font-size:'+((it.s||22)/4)+'cqw;';
 return st}
function ovHtml(ov){
 if(!ov||!Array.isArray(ov.i)||!ov.i.length)return '';
 const items=ov.i.map(it=>{
  if(it.t==='d'&&Array.isArray(it.p)&&it.p.length>1){
   const op=it.b==='marker'?' opacity="0.55"':'';
   const glow=it.b==='neon'?' style="filter:drop-shadow(0 0 3px '+esc(it.c||'#fff')+')"':'';
   return '<svg class="ovdraw" viewBox="0 0 100 100" preserveAspectRatio="none"'+glow+'><polyline points="'
    +it.p.map(p=>p[0]+','+p[1]).join(' ')+'" fill="none" stroke="'+esc(it.c||'#fff')
    +'" stroke-width="'+(((it.w||5)/4))+'" stroke-linecap="round" stroke-linejoin="round"'+op+'/></svg>'}
  if(it.t==='s'||it.t==='x'||it.t==='h'||it.t==='c')
   return '<span class="ovitem" style="'+ovItemStyle(it)+'">'+ovItemInner(it)+'</span>';
  return ''}).join('');
 return '<span class="ovlayer">'+items+'</span>'}
function ovMusicPlay(ov,vid,container){
 if(!ov||!ov.m||!vid)return null;
 const a=new Audio(ov.m);a.loop=true;a.preload='auto';
 const sync=()=>{if(vid.paused||vid.ended||vid.muted)a.pause();
  else a.play().catch(()=>{})};
 vid.addEventListener('play',sync);vid.addEventListener('pause',sync);
 vid.addEventListener('ended',sync);vid.addEventListener('volumechange',sync);
 if(container){const mo=new MutationObserver(()=>{
   if(!document.body.contains(container)){a.pause();mo.disconnect()}});
  mo.observe(document.body,{childList:true,subtree:true})}
 return a}
const ED_COLORS=['#ffffff','#00e676','#ffd60a','#ff3b30','#0a84ff','#ff2d92','#000000'];
const ED_PACKS=[
 ['Faces','😀 😂 😍 😎 😢 😮 😡 🥰 😴 🤔 🙄 😇 🤩 😜 🥳 😭 🤯 🫣'],
 ['Hearts','❤️ 🧡 💛 💚 💙 💜 🖤 🤍 💔 💖 💕 💯 ✨ ⭐ 🔥 🎉 👏 🙏'],
 ['Food','☕ 🍵 🍰 🎂 🍕 🍔 🍟 🌮 🍦 🍩 🍎 🍌 🍇 🍓 🥭 🍿 🧁 🍫'],
 ['Animals','🐶 🐱 🐰 🦁 🐯 🐼 🐸 🐵 🦋 🌹 🌸 🌻 🐢 🐠 🦄 🐥 🐺 🦉'],
 ['Hands','👍 👎 👌 ✌️ 🤞 👏 🙌 💪 👀 👂 👃 💋 🫶 🤝 ✋ 👊 🖐️ ☝️']];
const ED_KEYWORDS={coffee:'☕',tea:'🍵',cake:'🎂',heart:'❤️',fire:'🔥',star:'⭐',
 smile:'😀',laugh:'😂',love:'😍',cool:'😎',sad:'😢',party:'🎉',cat:'🐱',dog:'🐶',
 flower:'🌹',thumb:'👍',pray:'🙏',pizza:'🍕',burger:'🍔'};
function mediaEditor(o){
 const file=o.file,isVid=o.kind==='video';
 const url=URL.createObjectURL(file);
 const ov={i:[],m:'',mute:0};
 let dur=0,trimS=0,trimE=0,musicFile=null,musicUrl='',tool='',quality='hd',sel=-1;
 document.getElementById('meditor')?.remove();
 const el=document.createElement('div');el.id='meditor';el.className='meditor';
 const sizeMb=(file.size/1048576).toFixed(1);
 el.innerHTML=`
 <div class="edtop">
  <button class="edbtn" id="edClose" aria-label="Close">${ic('x',22)}</button>
  <span class="grow"></span>
  <button class="edbtn" id="edDownload" aria-label="Download">${ic('download',21)}</button>
  <button class="edbtn edhd" id="edHd" aria-label="Quality">HD<span class="edhdcheck" id="edHdCheck">✓</span></button>
  ${o.mode==='status'?`<button class="edbtn" id="edMusic" aria-label="Music">${ic('music',21)}</button>`:''}
  <button class="edbtn" id="edSticker" aria-label="Sticker">${ic('sticker',22)}</button>
  <button class="edbtn edaa" id="edText" aria-label="Text">Aa</button>
  <button class="edbtn" id="edDraw" aria-label="Draw">${ic('pencil',20)}</button>
 </div>
 ${isVid?`<div class="edtrim" id="edTrim">
   <div class="edframes" id="edFrames"></div>
   <div class="edtrimsel" id="edTrimSel">
    <span class="edhandle left" id="edHandleL"></span>
    <span class="edhandle right" id="edHandleR"></span>
   </div></div>
  <div class="edmetarow">
   <button class="edbtn small" id="edSound" aria-label="Sound on or off">${ic('volume',18)}</button>
   <span class="edmeta" id="edMeta">0:00 · ${sizeMb} MB</span>
   <span class="edmusicname" id="edMusicName"></span>
  </div>`:''}
 <div class="edstage" id="edStage">
  ${isVid?`<video id="edVid" src="${url}" playsinline preload="auto"></video>
   <button class="edbigplay" id="edBigPlay" aria-label="Play">${ic('playfill',40)}</button>`
   :`<img id="edImg" src="${url}" alt="Photo" draggable="false">`}
  <div class="edovlayer" id="edOvLayer"></div>
  <canvas class="edcanvas" id="edCanvas"></canvas>
  <div class="edmode" id="edMode" style="display:none"></div>
 </div>
 <div class="edselbar" id="edSelBar" style="display:none"></div>
 <div class="edpanel" id="edPanel" style="display:none"></div>
 <div class="edcaprow">
  <span class="edcapbox"><button class="edcapemoji" id="edCapEmoji" aria-label="Emoji">${ic('emoji',22)}</button>
   <input id="edCap" maxlength="300" placeholder="Add a caption..." autocomplete="off">
   ${o.mode==='status'?'<button class="edat" id="edAt" aria-label="Mention">@</button>':''}
  </span>
 </div>
 <div class="edbottom">
  ${o.mode==='status'
   ?`<button class="edaud" id="edAud">${ic('status',17)}<span id="edAudLbl">Status</span></button>`
   :`<span class="edto"><span class="edtoname">${esc(o.toLabel||'')}</span></span>`}
  <button class="edsend" id="edSend" aria-label="Send">${ic('sendfill',24)}</button>
 </div>
 <div class="edsheet" id="edSheet" style="display:none"></div>`;
 document.body.append(el);
 const q=s=>el.querySelector(s);
 const vid=q('#edVid'),stage=q('#edStage'),layer=q('#edOvLayer'),
  canvas=q('#edCanvas'),panel=q('#edPanel'),mode=q('#edMode'),sheetEl=q('#edSheet');
 const musicAudio=new Audio();musicAudio.loop=true;
 const close=()=>{vid?.pause();musicAudio.pause();
  removeEventListener('resize',fitCanvas);el.remove();
  URL.revokeObjectURL(url);if(musicUrl)URL.revokeObjectURL(musicUrl)};
 q('#edClose').onclick=close;
 q('#edDownload').onclick=()=>{
  const a=document.createElement('a');a.href=URL.createObjectURL(file);
  a.download=file.name||(isVid?'video.mp4':'photo.jpg');
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  toast('Saved to downloads')};
 /* --- overlay paint + drag + pinch --- */
 const paintSelBar=()=>{
  const bar=q('#edSelBar');const it=ov.i[sel];
  if(!it||tool){bar.style.display='none';return}
  bar.style.display='flex';
  const canColor=it.t==='x'||it.t==='h';
  bar.innerHTML=(canColor?ED_COLORS.map(c=>
    `<button class="edcolor sm${it.c===c?' on':''}" data-selcolor="${c}" style="background:${c}" aria-label="Color"></button>`).join(''):'')
   +(it.t==='x'?'<button class="edselbtn" id="edSelEdit">Edit</button>':'')
   +'<button class="edselbtn" id="edSelMinus" aria-label="Smaller">−</button>'
   +'<button class="edselbtn" id="edSelPlus" aria-label="Bigger">+</button>'
   +'<button class="edselbtn danger" id="edSelDel" aria-label="Delete">'+ic('trash',17)+'</button>';
  bar.querySelectorAll('[data-selcolor]').forEach(b=>b.onclick=()=>{
   it.c=b.dataset.selcolor;paintOv()});
  const sz=d=>{it.s=Math.max(14,Math.min(260,(it.s||46)+d));paintOv()};
  q('#edSelMinus').onclick=()=>sz(-8);q('#edSelPlus').onclick=()=>sz(8);
  q('#edSelDel').onclick=()=>{ov.i.splice(sel,1);sel=-1;paintOv()};
  const eb=q('#edSelEdit');if(eb)eb.onclick=()=>openTextMode(sel);
 };
 const paintOv=()=>{
  layer.innerHTML=ov.i.map((it,n)=>{
   if(it.t==='d')return '';
   return `<span class="ovitem editem${n===sel?' sel':''}" data-editem="${n}" style="${ovItemStyle(it)}">${ovItemInner(it)}</span>`}).join('');
  layer.querySelectorAll('[data-editem]').forEach(node=>{
   const it=ov.i[+node.dataset.editem];if(!it)return;
   node.addEventListener('pointerdown',e=>{
    if(tool)return;e.preventDefault();e.stopPropagation();
    sel=+node.dataset.editem;
    layer.querySelectorAll('[data-editem]').forEach(n2=>
     n2.classList.toggle('sel',+n2.dataset.editem===sel));
    paintSelBar();
    const r=stage.getBoundingClientRect();
    /* v111: dono ungliyan ek hi shared map mein — pehle har node ka
       apna map tha aur paintOv rebuild kar deta tha, is liye pinch
       size kabhi badalta hi nahi tha. Grab offset bhi rakha hai taake
       item ungli par jump na kare. */
    const ptrs=layer._ptrs||(layer._ptrs=new Map());
    ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    const grabX=it.x-(e.clientX-r.left)/r.width*100;
    const grabY=it.y-(e.clientY-r.top)/r.height*100;
    let pinch0=0,size0=it.s||46;
    const move=ev=>{
     if(!ptrs.has(ev.pointerId))return;
     ptrs.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});
     if(ptrs.size>=2){
      const [a,b]=[...ptrs.values()];
      const d=Math.hypot(a.x-b.x,a.y-b.y);
      if(!pinch0){pinch0=d;size0=it.s||46}
      else{it.s=Math.max(14,Math.min(260,size0*d/Math.max(1,pinch0)));
       node.style.cssText=ovItemStyle(it)}
      return}
     it.x=Math.max(2,Math.min(98,(ev.clientX-r.left)/r.width*100+grabX));
     it.y=Math.max(2,Math.min(98,(ev.clientY-r.top)/r.height*100+grabY));
     node.style.left=it.x+'%';node.style.top=it.y+'%'};
    const up=ev=>{ptrs.delete(ev.pointerId);
     if(!ptrs.size){pinch0=0;removeEventListener('pointermove',move);
      removeEventListener('pointerup',up);removeEventListener('pointercancel',up)}};
    addEventListener('pointermove',move);
    addEventListener('pointerup',up);addEventListener('pointercancel',up)});
  });
  paintSelBar();
 };
 /* --- video / trim --- */
 const paintTrim=()=>{
  const s=q('#edTrimSel');if(!s||!dur)return;
  s.style.left=(trimS/dur*100)+'%';
  s.style.width=Math.max(3,(trimE-trimS)/dur*100)+'%';
  const m=q('#edMeta');
  if(m)m.textContent=fmtDur(trimE-trimS)+' · '+sizeMb+' MB';};
 if(vid){
  vid.onloadedmetadata=()=>{
   dur=isFinite(vid.duration)?vid.duration:0;trimS=0;
   trimE=o.mode==='status'?Math.min(dur,60):dur;
   paintTrim();makeFrames();vid.play().catch(()=>{})};
  vid.ontimeupdate=()=>{
   if(dur&&trimE>trimS&&vid.currentTime>=trimE-0.05&&!vid.paused){
    vid.pause();vid.currentTime=trimS;syncPlay()}};
  const syncPlay=()=>{
   const bp=q('#edBigPlay');if(bp)bp.style.display=vid.paused?'grid':'none';
   if(musicFile){if(vid.paused||vid.muted)musicAudio.pause();
    else musicAudio.play().catch(()=>{})}};
  vid.onplay=syncPlay;vid.onpause=syncPlay;
  q('#edBigPlay').onclick=e=>{e.stopPropagation();
   if(vid.currentTime<trimS||vid.currentTime>=trimE-0.05)vid.currentTime=trimS;
   vid.play().catch(()=>{})};
  const bar=q('#edTrim');
  const drag=(node,side)=>{
   node.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();
    const move=ev=>{if(!dur)return;const r=bar.getBoundingClientRect();
     const t=Math.max(0,Math.min(dur,(ev.clientX-r.left)/r.width*dur));
     const maxLen=o.mode==='status'?60:dur;
     if(side==='l'){trimS=Math.min(t,Math.max(0,trimE-1));
      if(trimE-trimS>maxLen)trimE=trimS+maxLen}
     else{trimE=Math.max(t,trimS+1);
      if(trimE-trimS>maxLen)trimS=trimE-maxLen}
     paintTrim();if(side==='l')vid.currentTime=trimS};
    const up=()=>{removeEventListener('pointermove',move);
     removeEventListener('pointerup',up)};
    addEventListener('pointermove',move);addEventListener('pointerup',up)});};
  drag(q('#edHandleL'),'l');drag(q('#edHandleR'),'r');
  const makeFrames=()=>{
   const strip=q('#edFrames');if(!strip||!dur)return;
   const fv=document.createElement('video');
   fv.muted=true;fv.playsInline=true;fv.preload='auto';fv.src=url;
   const cv=document.createElement('canvas');cv.width=72;cv.height=48;
   const cx=cv.getContext('2d');let i=0;const N=10;
   const grab=()=>{if(i>=N||!document.body.contains(el)){fv.removeAttribute('src');return}
    const onSeek=()=>{fv.removeEventListener('seeked',onSeek);
     try{cx.drawImage(fv,0,0,72,48);
      const img=document.createElement('img');
      img.src=cv.toDataURL('image/jpeg',0.6);strip.append(img)}catch(e){}
     i++;grab()};
    fv.addEventListener('seeked',onSeek);
    try{fv.currentTime=dur*(i+0.5)/N}catch(e){onSeek()}};
   fv.onloadedmetadata=grab;fv.onerror=()=>{};};
  q('#edSound').onclick=()=>{
   ov.mute=ov.mute?0:1;vid.muted=!!ov.mute;
   q('#edSound').innerHTML=ic(ov.mute?'mute':'volume',18);
   if(ov.mute)musicAudio.pause();
   else if(musicFile&&!vid.paused)musicAudio.play().catch(()=>{})};
 }
 stage.addEventListener('click',e=>{
  if(tool)return;
  if(e.target.closest('.editem,.edbigplay'))return;
  if(sel>=0){sel=-1;paintOv();return}
  if(vid){if(vid.paused){
    if(vid.currentTime<trimS||vid.currentTime>=trimE-0.05)vid.currentTime=trimS;
    vid.play().catch(()=>{})}else vid.pause()}});
 /* --- color slider (draw/text) --- */
 const sliderHtml='<div class="edslider" id="edSlider"><span class="edsliderthumb" id="edSliderThumb"></span></div>';
 const wireSlider=(get,set)=>{
  const sl=q('#edSlider'),th=q('#edSliderThumb');if(!sl)return;
  const paint=()=>{const c=get();th.style.background=c};
  const pick=e=>{const r=sl.getBoundingClientRect();
   const t=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));
   th.style.top=(t*100)+'%';
   let c;
   if(t<0.04)c='#ffffff';else if(t>0.97)c='#000000';
   else c='hsl('+Math.round((t-0.04)/0.93*360)+',100%,55%)';
   set(c);paint()};
  sl.addEventListener('pointerdown',e=>{e.preventDefault();
   sl.setPointerCapture(e.pointerId);pick(e);
   const mv=ev=>pick(ev);
   const up=()=>{sl.removeEventListener('pointermove',mv);
    sl.removeEventListener('pointerup',up)};
   sl.addEventListener('pointermove',mv);sl.addEventListener('pointerup',up)});
  paint()};
 const setMode=t=>{
  tool=t;sel=-1;
  el.classList.toggle('moding',t==='draw'||t==='text');
  canvas.style.pointerEvents=tool==='draw'?'auto':'none';
  canvas.style.zIndex=tool==='draw'?'4':'2';
  mode.style.display=(tool==='draw'||tool==='text')?'block':'none';
  sheetEl.style.display=tool==='sticker'?'flex':'none';
  if(tool!=='music'&&tool!=='hd'&&tool!=='emoji'&&tool!=='mention'){
   panel.style.display='none';panel.innerHTML=''}
  ['edMusic','edSticker','edText','edDraw'].forEach(id=>
   q('#'+id)?.classList.toggle('on',
    (id==='edMusic'&&tool==='music')||(id==='edSticker'&&tool==='sticker')
    ||(id==='edText'&&tool==='text')||(id==='edDraw'&&tool==='draw')));
  paintOv();
 };
 /* --- draw mode (screenshot 2) --- */
 let drawColor='#ffd60a',brush='pen';
 const BRUSHES=[['pen','Thin',4],['marker','Marker',11],['neon','Neon',6]];
 function openDrawMode(){
  setMode('draw');
  mode.innerHTML=`<div class="edmodebar">
    <button class="eddone" id="edDrawDone">Done</button>
    <button class="edbtn" id="edUndo" aria-label="Undo">${ic('back',20)}</button>
    <span class="grow"></span>
    <span class="edbtn on edmodepencil">${ic('pencil',20)}</span></div>
   ${sliderHtml}
   <div class="edbrushrow">${BRUSHES.map(([b,lbl])=>
    `<button class="edbrush${brush===b?' on':''}" data-brush="${b}" aria-label="${lbl}">
     <svg viewBox="0 0 40 24"><path d="M4 16 C12 4,20 22,28 10 L36 6" fill="none" stroke="#fff"
      stroke-width="${b==='marker'?6:b==='neon'?4:2.5}" stroke-linecap="round"
      ${b==='marker'?'opacity=".55"':''}/></svg></button>`).join('')}</div>`;
  wireSlider(()=>drawColor,c=>drawColor=c);
  mode.querySelectorAll('[data-brush]').forEach(b=>b.onclick=()=>{
   brush=b.dataset.brush;
   mode.querySelectorAll('.edbrush').forEach(x=>x.classList.toggle('on',x===b))});
  q('#edUndo').onclick=()=>{
   for(let i=ov.i.length-1;i>=0;i--)if(ov.i[i].t==='d'){ov.i.splice(i,1);break}
   paintCanvas()};
  q('#edDrawDone').onclick=()=>setMode('');
 }
 /* --- text mode (screenshot 3) --- */
 function openTextMode(editIdx){
  const old=editIdx!=null&&ov.i[editIdx]?.t==='x'?ov.i[editIdx]:null;
  const st={v:old?old.v:'',c:old?old.c||'#ffffff':'#ffffff',
   f:old?old.f||0:0,a:old?old.a||'center':'center',bg:old?!!old.bg:false};
  setMode('text');
  mode.innerHTML=`<div class="edmodebar">
    <button class="eddone" id="edTextDone">Done</button>
    <span class="grow"></span>
    <button class="edbtn" id="edAlign" aria-label="Alignment">
     <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h16M7 12h10M5 18h14"/></svg></button>
    <button class="edbtn${st.bg?' on':''}" id="edTextBg" aria-label="Text background"><b class="edabg">A</b></button></div>
   ${sliderHtml}
   <div class="edtextwrap"><textarea id="edTextIn" maxlength="120" rows="3"
     placeholder="Add text">${esc(st.v)}</textarea></div>
   <div class="edfontrow">${ED_FONTS.map((f,i)=>
    `<button class="edfont${st.f===i?' on':''}" data-font="${i}" style="font-family:${f}">Aa</button>`).join('')}</div>`;
  const inp=q('#edTextIn');
  const paintIn=()=>{inp.style.color=st.c;inp.style.fontFamily=ED_FONTS[st.f];
   inp.style.textAlign=st.a;
   inp.style.background=st.bg?'rgba(0,0,0,.72)':'transparent';
   inp.style.borderRadius=st.bg?'10px':'0'};
  paintIn();
  wireSlider(()=>st.c,c=>{st.c=c;paintIn()});
  mode.querySelectorAll('[data-font]').forEach(b=>b.onclick=()=>{
   st.f=+b.dataset.font;
   mode.querySelectorAll('.edfont').forEach(x=>x.classList.toggle('on',x===b));
   paintIn();inp.focus()});
  q('#edAlign').onclick=()=>{
   st.a=st.a==='center'?'left':st.a==='left'?'right':'center';paintIn();inp.focus()};
  q('#edTextBg').onclick=e=>{st.bg=!st.bg;
   e.currentTarget.classList.toggle('on',st.bg);paintIn();inp.focus()};
  q('#edTextDone').onclick=()=>{
   const v=inp.value.trim();
   if(old){if(v)Object.assign(old,{v,c:st.c,f:st.f,a:st.a,bg:st.bg?1:0});
    else ov.i.splice(editIdx,1)}
   else if(v)ov.i.push({t:'x',v,x:50,y:42,c:st.c,s:30,f:st.f,a:st.a,bg:st.bg?1:0});
   setMode('')};
  setTimeout(()=>inp.focus(),60);
 }
 /* --- sticker sheet (screenshot 4) --- */
 function openStickerSheet(){
  setMode('sticker');
  const now=new Date();
  const tm=now.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
  sheetEl.innerHTML=`
   <div class="edsheetgrab"></div>
   <div class="edsheethead">
    <button class="edbtn" id="edSheetBack" aria-label="Back">${ic('back',20)}</button>
    <label class="edsheetsearch">${ic('search',18)}
     <input id="edSheetQ" placeholder="Search" autocomplete="off"></label>
    <span class="edbtn on">${ic('sticker',21)}</span></div>
   <div class="edsheettabs">
    <button id="edTabEmoji" aria-label="Emoji">${ic('emoji',22)}</button>
    <button id="edTabSticker" class="on" aria-label="Stickers">${ic('sticker',22)}</button></div>
   <div class="edsheetbody" id="edSheetBody"></div>
   <div class="edsheetpacks" id="edSheetPacks">
    <button data-pack="content" aria-label="Content stickers">${'🕐'}</button>
    <button data-pack="shapes" aria-label="Shapes">⬢</button>
    ${ED_PACKS.map(([n,e])=>`<button data-pack="${n}" aria-label="${n}">${e.split(' ')[0]}</button>`).join('')}
   </div>`;
  const body=q('#edSheetBody');
  const place=it=>{ov.i.push(it);setMode('');sel=ov.i.length-1;paintOv()};
  const stickerGrid=(list)=>`<div class="edstickgrid">${list.map(s=>
    `<button data-stk="${s}">${s}</button>`).join('')}</div>`;
  const renderSheet=(tab,query)=>{
   q('#edTabEmoji').classList.toggle('on',tab==='emoji');
   q('#edTabSticker').classList.toggle('on',tab==='sticker');
   if(query){
    const hits=new Set();
    Object.entries(ED_KEYWORDS).forEach(([k,v])=>{if(k.includes(query))hits.add(v)});
    ED_PACKS.forEach(([,e])=>e.split(' ').forEach(s=>{if(s.includes(query))hits.add(s)}));
    body.innerHTML=hits.size?stickerGrid([...hits])
     :'<p class="edsheetempty">No stickers found</p>';
   }else if(tab==='emoji'){
    body.innerHTML=ED_PACKS.map(([n,e])=>
     `<div class="edsheetttl">${n}</div>${stickerGrid(e.split(' '))}`).join('');
   }else{
    body.innerHTML=`
     <div class="edsheetttl" data-sec="content">Content Stickers</div>
     <div class="edcontentrow">
      <button class="edtimepill" id="edStkTime">${esc(tm)}</button>
      <button class="edclockbtn" id="edStkClock" aria-label="Clock">${edClockSvg(tm)}</button>
      <button class="edlocpill" id="edStkLoc"><span class="edlocpin">📍</span><span class="edlocbar"></span></button>
     </div>
     <div class="edsheetttl" data-sec="shapes">Shapes</div>
     <div class="edshaperow">${['arrow','circle','square','thought','speech','rectspeech'].map(s=>
      `<button data-shape="${s}" aria-label="${s}">${edShapeSvg(s,'#00e676')}</button>`).join('')}</div>
     ${ED_PACKS.map(([n,e])=>`<div class="edsheetttl" data-sec="${n}">${n}</div>${stickerGrid(e.split(' '))}`).join('')}`;
    q('#edStkTime').onclick=()=>place({t:'c',kind:'time',v:tm,x:50,y:40,s:24});
    q('#edStkClock').onclick=()=>place({t:'c',kind:'clock',tm,x:50,y:40,s:110});
    q('#edStkLoc').onclick=()=>{
     if(!navigator.geolocation)return toast('Location is not available on this phone');
     toast('Finding your location…');
     navigator.geolocation.getCurrentPosition(async pos=>{
      let label='';
      try{
       const r=await fetch('https://api.bigdatacloud.net/data/reverse-geocode-client?latitude='
        +pos.coords.latitude+'&longitude='+pos.coords.longitude+'&localityLanguage=en');
       const j=await r.json();label=j.city||j.locality||j.principalSubdivision||'';
      }catch(e){}
      if(!label)label=pos.coords.latitude.toFixed(2)+', '+pos.coords.longitude.toFixed(2);
      place({t:'c',kind:'loc',v:'📍 '+label,x:50,y:40,s:22});
     },()=>toast('Location permission is off'),{timeout:10000})};
    body.querySelectorAll('[data-shape]').forEach(b=>b.onclick=()=>
     place({t:'h',v:b.dataset.shape,c:'#00e676',x:50,y:42,s:110}));
   }
   body.querySelectorAll('[data-stk]').forEach(b=>b.onclick=()=>
    place({t:'s',v:b.dataset.stk,x:50,y:42,s:52}));
  };
  renderSheet('sticker','');
  q('#edTabEmoji').onclick=()=>renderSheet('emoji',q('#edSheetQ').value.trim().toLowerCase());
  q('#edTabSticker').onclick=()=>renderSheet('sticker',q('#edSheetQ').value.trim().toLowerCase());
  q('#edSheetQ').oninput=e=>renderSheet(
   q('#edTabEmoji').classList.contains('on')?'emoji':'sticker',
   e.target.value.trim().toLowerCase());
  q('#edSheetBack').onclick=()=>setMode('');
  q('#edSheetPacks').querySelectorAll('[data-pack]').forEach(b=>b.onclick=()=>{
   renderSheet('sticker','');
   body.querySelector('[data-sec="'+b.dataset.pack+'"]')
    ?.scrollIntoView({behavior:'smooth',block:'start'})});
 }
 /* --- HD quality sheet --- */
 function openHdSheet(){
  setMode('hd');panel.style.display='block';
  const stdMb=isVid?Math.max(0.2,file.size/1048576*0.35).toFixed(1)
   :Math.max(0.1,file.size/1048576*0.4).toFixed(1);
  panel.innerHTML=`<div class="edhdttl">Quality</div>
   <button class="edhdrow" data-q="hd"><span class="grow">
     <b>HD</b><small>Original quality</small></span>
     <span class="edhdsize">${sizeMb} MB</span>
     <span class="radio ${quality==='hd'?'on':''}"></span></button>
   <button class="edhdrow" data-q="standard"><span class="grow">
     <b>Standard</b><small>Smaller size, faster to send</small></span>
     <span class="edhdsize">≈ ${stdMb} MB</span>
     <span class="radio ${quality==='standard'?'on':''}"></span></button>`;
  panel.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{
   quality=b.dataset.q;
   q('#edHdCheck').style.display=quality==='hd'?'grid':'none';
   setMode('')});
 }
 /* --- music (status) --- */
 function openMusicPanel(){
  setMode('music');panel.style.display='block';
  panel.innerHTML=`<div class="edtoolrow">
    <span class="grow edmusiclbl">${musicFile?esc(musicFile.name):'No music added'}</span>
    ${musicFile?'<button class="edadd ghost" id="edMusicDel">Remove</button>':''}
    <button class="edadd" id="edMusicPick">${musicFile?'Change':'Add music'}</button></div>`;
  q('#edMusicPick').onclick=()=>{
   const inp=document.createElement('input');
   inp.type='file';inp.accept='audio/*';
   inp.onchange=()=>{const f=inp.files[0];inp.remove();if(!f)return;
    if(f.size>15*1024*1024)return toast('Music file is too big (15MB max)');
    musicFile=f;
    if(musicUrl)URL.revokeObjectURL(musicUrl);
    musicUrl=URL.createObjectURL(f);musicAudio.src=musicUrl;
    const nm=q('#edMusicName');if(nm)nm.textContent='♪ '+f.name;
    if(vid&&!vid.paused&&!vid.muted)musicAudio.play().catch(()=>{});
    openMusicPanel()};
   document.body.append(inp);inp.click()};
  const del=q('#edMusicDel');
  if(del)del.onclick=()=>{musicFile=null;musicAudio.pause();
   musicAudio.removeAttribute('src');
   const nm=q('#edMusicName');if(nm)nm.textContent='';openMusicPanel()};
 }
 q('#edHd').onclick=()=>tool==='hd'?setMode(''):openHdSheet();
 const edMus=q('#edMusic');if(edMus)edMus.onclick=()=>tool==='music'?setMode(''):openMusicPanel();
 q('#edSticker').onclick=()=>tool==='sticker'?setMode(''):openStickerSheet();
 q('#edText').onclick=()=>tool==='text'?setMode(''):openTextMode();
 q('#edDraw').onclick=()=>tool==='draw'?setMode(''):openDrawMode();
 /* caption emoji + mention */
 q('#edCapEmoji').onclick=()=>{
  if(tool==='emoji'){setMode('');return}
  setMode('emoji');panel.style.display='block';
  panel.innerHTML='<div class="edstickgrid sm">'+ED_PACKS.flatMap(([,e])=>e.split(' '))
   .map(s=>`<button data-capemoji="${s}">${s}</button>`).join('')+'</div>';
  panel.querySelectorAll('[data-capemoji]').forEach(b=>b.onclick=()=>{
   const cap=q('#edCap');cap.value+=b.dataset.capemoji;cap.focus()})};
 const edAtBtn=q('#edAt');if(edAtBtn)edAtBtn.onclick=()=>{
  const ids=friendIds().map(id=>profiles[id]).filter(p=>p&&p.username);
  if(!ids.length)return toast('No friends to mention yet');
  setMode('mention');panel.style.display='block';
  panel.innerHTML=`<div class="edmentions">${ids.map(p=>
   `<button data-edmention="${esc(p.username)}">${av(p,'sm')}<span><b>${esc(p.name||'')}</b><small>@${esc(p.username)}</small></span></button>`).join('')}</div>`;
  panel.querySelectorAll('[data-edmention]').forEach(b=>b.onclick=()=>{
   const cap=q('#edCap');
   cap.value=(cap.value.trim()+' @'+b.dataset.edmention+' ').trimStart();
   setMode('');cap.focus()})};
 /* --- draw canvas --- */
 const fitCanvas=()=>{const r=stage.getBoundingClientRect();
  canvas.width=Math.max(2,r.width);canvas.height=Math.max(2,r.height);
  paintCanvas()};
 const paintCanvas=()=>{
  const cx=canvas.getContext('2d');cx.clearRect(0,0,canvas.width,canvas.height);
  const k=canvas.width/400;
  for(const it of ov.i){if(it.t!=='d'||!it.p||it.p.length<2)continue;
   cx.beginPath();cx.strokeStyle=it.c||'#fff';
   cx.lineWidth=(it.w||5)*k;cx.lineCap='round';cx.lineJoin='round';
   cx.globalAlpha=it.b==='marker'?0.55:1;
   cx.shadowBlur=it.b==='neon'?12*k:0;cx.shadowColor=it.c||'#fff';
   it.p.forEach((p,i)=>{const x=p[0]/100*canvas.width,y=p[1]/100*canvas.height;
    i?cx.lineTo(x,y):cx.moveTo(x,y)});cx.stroke()}
  cx.globalAlpha=1;cx.shadowBlur=0};
 requestAnimationFrame(fitCanvas);
 addEventListener('resize',fitCanvas);
 let drawing=null;
 canvas.addEventListener('pointerdown',e=>{
  if(tool!=='draw')return;e.preventDefault();
  const r=stage.getBoundingClientRect();
  const w=(BRUSHES.find(b=>b[0]===brush)||BRUSHES[0])[2];
  drawing={t:'d',c:drawColor,w,b:brush,p:[[
   Math.round((e.clientX-r.left)/r.width*1000)/10,
   Math.round((e.clientY-r.top)/r.height*1000)/10]]};
  ov.i.push(drawing);canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener('pointermove',e=>{
  if(!drawing)return;
  const r=stage.getBoundingClientRect();
  const p=[Math.round((e.clientX-r.left)/r.width*1000)/10,
   Math.round((e.clientY-r.top)/r.height*1000)/10];
  const last=drawing.p[drawing.p.length-1];
  if(Math.hypot(p[0]-last[0],p[1]-last[1])<0.8)return;
  drawing.p.push(p);paintCanvas()});
 const endDraw=()=>{if(drawing&&drawing.p.length<2)
   ov.i=ov.i.filter(x=>x!==drawing);
  drawing=null;paintCanvas()};
 canvas.addEventListener('pointerup',endDraw);
 canvas.addEventListener('pointercancel',endDraw);
 /* --- audience (status) --- */
 const paintAud=()=>{const l=q('#edAudLbl');if(!l)return;
  const a=statusAudienceOf(me);
  l.textContent='Status'+(a.mode==='sab'?'':' ('+audienceLabel(a)+')')};
 if(o.mode==='status'){paintAud();
  q('#edAud').onclick=()=>statusAudienceSheet(()=>paintAud())}
 /* --- standard quality asal conversion --- */
 async function standardPhoto(){
  try{
   const bmp=await createImageBitmap(file);
   const sc=Math.min(1,1280/Math.max(bmp.width,bmp.height));
   const c=document.createElement('canvas');
   c.width=Math.round(bmp.width*sc);c.height=Math.round(bmp.height*sc);
   c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);bmp.close?.();
   const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.8));
   return blob&&blob.size<file.size?new File([blob],'photo.jpg',{type:'image/jpeg'}):file;
  }catch(e){return file}}
 async function standardVideo(onPct){
  if(!vid||typeof MediaRecorder==='undefined'||!vid.captureStream)return null;
  try{
   const vw=vid.videoWidth||720,vh=vid.videoHeight||1280;
   const sc=Math.min(1,854/Math.max(vw,vh));
   const c=document.createElement('canvas');
   c.width=Math.round(vw*sc/2)*2;c.height=Math.round(vh*sc/2)*2;
   const cx=c.getContext('2d');
   const stream=c.captureStream(30);
   if(!ov.mute){try{vid.captureStream().getAudioTracks()
     .forEach(t=>stream.addTrack(t))}catch(e){}}
   const mime=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9,opus','video/webm']
    .find(m=>{try{return MediaRecorder.isTypeSupported(m)}catch(e){return false}});
   if(!mime)return null;
   const rec=new MediaRecorder(stream,{mimeType:mime,
    videoBitsPerSecond:1200000,audioBitsPerSecond:96000});
   const chunks=[];rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
   const done=new Promise(r=>rec.onstop=r);
   const end=trimE>trimS?trimE:dur;
   vid.pause();vid.currentTime=trimS;
   await new Promise(r=>{const h=()=>{vid.removeEventListener('seeked',h);r()};
    vid.addEventListener('seeked',h);setTimeout(r,1500)});
   rec.start(250);
   await vid.play();
   await new Promise(res=>{
    const tick=()=>{
     cx.drawImage(vid,0,0,c.width,c.height);
     if(onPct&&end>trimS)onPct(Math.min(100,Math.round(
      (vid.currentTime-trimS)/(end-trimS)*100)));
     if(vid.currentTime>=end-0.05||vid.ended||!document.body.contains(el)){
      vid.pause();res();return}
     requestAnimationFrame(tick)};
    tick()});
   rec.stop();await done;
   const blob=new Blob(chunks,{type:mime.split(';')[0]});
   if(!blob.size||blob.size>=file.size)return null;
   const ext=mime.includes('mp4')?'mp4':'webm';
   return new File([blob],'video.'+ext,{type:blob.type});
  }catch(e){return null}}
 /* --- send --- */
 q('#edSend').onclick=async()=>{
  const btn=q('#edSend');btn.disabled=true;btn.style.opacity=.55;
  if(await mediaBlocked(file,isVid)){
   btn.disabled=false;btn.style.opacity=1;
   return toast('This '+(isVid?'video':'photo')+' cannot be sent')}
  let outFile=file,outTrimS=isVid?trimS:0,outTrimE=isVid?trimE:0,outDur=dur;
  if(quality==='standard'){
   const meta=q('#edMeta');
   if(isVid){
    const conv=await standardVideo(p=>{
     if(meta)meta.textContent='Standard quality · '+p+'%'});
    if(conv){outFile=conv;outDur=Math.max(0,(trimE>trimS?trimE:dur)-trimS);
     outTrimS=0;outTrimE=outDur}
    else toast('Standard quality is not supported on this phone, sending in HD');
   }else outFile=await standardPhoto();
  }
  const res={caption:q('#edCap').value.trim(),dur:outDur,
   trimS:outTrimS,trimE:outTrimE,file:outFile,quality,
   ov:{i:ov.i,m:'',mute:ov.mute},musicFile};
  close();o.onSend(res)};
 paintOv();
}

function addStatusSheet(picked){
 /* v101: WhatsApp jaisa editor — music/sticker/text/draw/caption/audience */
 if(!(picked instanceof File)){const inp=document.createElement('input');
  inp.type='file';inp.accept='video/mp4,video/webm,video/quicktime,video/*';
  inp.onchange=()=>{const f=inp.files[0];inp.remove();if(f)addStatusSheet(f)};
  document.body.append(inp);inp.click();return}
 if(picked.size>50*1024*1024)return toast('Video is too big (over 50MB). Choose a smaller video');
 mediaEditor({file:picked,kind:'video',mode:'status',onSend:res=>{
  const file=res.file||picked,dur=res.dur,s0=res.trimS,e0=res.trimE;
  const ovEnc=ovEncode(res.ov);
  const hash='#d='+dur.toFixed(1)+'&s='+s0.toFixed(1)+'&e='+e0.toFixed(1)
   +(ovEnc?'&ov='+ovEnc:'');
  const pend={id:'pending-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),
   user_id:me.id,text:res.caption,pending:true,progress:0,
   created_at:new Date().toISOString(),
   image_url:URL.createObjectURL(file)+hash};
  pend.token=makeCancelToken();
  pendingStatuses.push(pend);
  tab='status';view=null;render();
  const setP=pct=>{pend.progress=Math.max(0,Math.min(100,Math.round(pct)));
   const r=document.getElementById('pendRing');
   if(r){r.style.setProperty('--p',pend.progress);const i=r.querySelector('i');if(i)i.textContent=pend.progress+'%'}};
  (async()=>{
   let f=file;
   try{
    if(!/\.(mp4|webm|mov|m4v)$/i.test(f.name||'')){
     const ext=(f.type||'').includes('webm')?'webm':(f.type||'').includes('quicktime')?'mov':'mp4';
     f=new File([f],'status-video.'+ext,{type:f.type||'video/mp4'})}
    let ov=res.ov,musicPath=null;
    if(res.musicFile){
     const mUrl=await uploadPhoto(res.musicFile,'music-',
      {id:pend.id,token:pend.token});
     if(pend.token.cancelled){
      const mp=storagePathOf(mUrl);if(mp)try{await sb.storage.from('gupshup').remove([mp])}catch(e){}
      return}
     if(mUrl){ov={...ov,m:mUrl};musicPath=storagePathOf(mUrl)}
     else toast('Music nahi laga, status bina music ke lag raha hai');}
    let image_url=await uploadPhoto(f,'status-',
     {id:pend.id,token:pend.token,onProgress:p=>setP(p)});
    if(pend.token.cancelled){
     const paths=[storagePathOf(image_url),musicPath].filter(Boolean);
     if(paths.length)try{await sb.storage.from('gupshup').remove(paths)}catch(e){}
     return}
    if(!image_url)throw new Error('upload');
    const enc2=ovEncode(ov);
    image_url+='#d='+dur.toFixed(1)+'&s='+s0.toFixed(1)+'&e='+e0.toFixed(1)
     +(enc2?'&ov='+enc2:'');
    if(pend.token.cancelled){
     const paths=[storagePathOf(image_url),musicPath].filter(Boolean);
     if(paths.length)try{await sb.storage.from('gupshup').remove(paths)}catch(e){}
     return}
    const{data:insRow,error}=await sb.from('statuses').insert(
     {user_id:me.id,image_url,text:res.caption}).select('id').single();
    if(error)throw error;
    setP(100);
    try{if(insRow&&insRow.id)statusBlobCache.set(insRow.id,URL.createObjectURL(f))}catch(e){}
    pendingStatuses=pendingStatuses.filter(x=>x.id!==pend.id);
    await loadAll();if(tab==='status'&&!view)render();
   }catch(e){
    shadeDone(pend.id);
    pendingStatuses=pendingStatuses.filter(x=>x.id!==pend.id);
    if(tab==='status'&&!view)render();
    if(!pend.token.cancelled)toast('Status nahi laga, dobara try karo');
   }
  })();
 }});
}

function heartBurst(v,big){
 const box=v&&v.querySelector('#heartFly');if(!box)return;
 const hearts=[['42%','46px','0s','18px','30px'],['50%','62px','.16s','-22px','-34px'],['58%','40px','.32s','14px','24px']];
 if(big){const b=document.createElement('i');b.className='bigheart';b.textContent='❤️';
  b.style.left='50%';b.style.fontSize='110px';box.append(b);setTimeout(()=>b.remove(),1050)}
 hearts.forEach(([left,size,delay,sw1,sw2])=>{
  const h=document.createElement('i');h.textContent='❤️';
  h.style.left=left;h.style.fontSize=size;h.style.animationDelay=delay;
  h.style.setProperty('--sway1',sw1);h.style.setProperty('--sway2',sw2);
  box.append(h);setTimeout(()=>h.remove(),2600)});
 ['38%','47%','56%','63%'].forEach((left,i)=>{
  const sp=document.createElement('i');sp.className='spark';sp.textContent='';
  sp.style.left=left;sp.style.fontSize=(16+i*3)+'px';
  sp.style.animationDelay=(.1+i*.14)+'s';
  sp.style.setProperty('--sway1',(i%2?-16:16)+'px');
  sp.style.setProperty('--sway2',(i%2?22:-22)+'px');
  box.append(sp);setTimeout(()=>sp.remove(),2600)});
 if(navigator.vibrate)navigator.vibrate(35);
}
let viewerTimer=null;
function statusViewer(uid,list,idx){
 clearTimeout(viewerTimer);
 const p=profiles[uid],s=list[idx];if(!s)return closeViewer();
 const seen=seenSet();seen.add(s.id);
 localStorage.setItem('gupshup_seen_status',JSON.stringify([...seen].slice(-300)));
 /* Dekhne walon ki list ke liye nishan lagao (table SQL ke baad banti hai, pehle khamoshi) */
 const markViewed=()=>{
  if(uid===me.id||v._viewMarked)return;v._viewMarked=true;
  sb.from('status_views').upsert({status_id:s.id,viewer_id:me.id,viewed_at:new Date().toISOString()},
   {onConflict:'status_id,viewer_id'}).then(({error})=>{
    if(error&&/status_views|does not exist|schema cache/i.test(error.message||''))viewsOk=false;
   }).catch(()=>{});};
 const grads=['linear-gradient(160deg,#0a4d3a,#04101f)','linear-gradient(160deg,#123a6d,#04101f)','linear-gradient(160deg,#5c2e0a,#160b04)','linear-gradient(160deg,#3a0a4d,#0d0416)'];
 let h=0;for(const c of s.id)h=(h*31+c.charCodeAt(0))%997;
 const v=document.createElement('div');v.className='viewer';v.id='viewer';
 v.dataset.statusId=s.id;v.dataset.statusUid=uid;
 const isVid=isVideoStatus(s),meta=statusMeta(s),isFriend=friendIds().includes(uid);
 const rel=uid===me.id?'mine':relState(uid);
 const reqPriv=p?.settings?.privacy?.requests||'sab';
 const myViewers=viewsFor(s.id),myLikers=likesFor(s.id),liked=iLiked(s.id);
 v.style.background=s.image_url?'#000':grads[h%grads.length];
 v.innerHTML=`<div class="bars">${list.map((_,i)=>`<div class="bar"><i id="bar${i}" style="transform:scaleX(${i<idx?1:0})"></i></div>`).join('')}</div>
 <div class="vhead"><button class="iconbtn" id="vBack" style="color:#fff">${ic('back',23)}</button>
 <button class="vwho" id="vWho" aria-label="Profile dekho"><span class="vdpwrap">${av(p,'sm')}${uid===me.id?'<span class="vplus">+</span>':''}</span>
 <span class="grow" style="text-align:left"><span style="font-weight:700;display:block">${uid===me.id?'My status':esc(p?.name||'')}</span>
 <span class="small" style="color:rgba(255,255,255,.78);display:block">${statusTimeLabel(s.created_at)}</span></span></button>
 ${isVid?`<button class="iconbtn" id="vMute" style="color:#fff" aria-label="Awaaz band/chalu">${ic('volume',20)}</button>`:''}
 <button class="iconbtn" id="vMenu" style="color:#fff" aria-label="Menu">${ic('dots',22)}</button></div>
 <div class="vbody">${isVid?`<video id="vVid" playsinline disablepictureinpicture preload="auto" poster="" style="width:100%;height:100%;object-fit:contain;background:#000"></video>${ovHtml(meta.ov)}<button class="vtapplay" id="vTapPlay" style="display:none">▶<span>Awaaz ke saath chalao</span></button>`:s.image_url?`<img src="${esc(s.image_url)}">`:`<div class="vtext">${richText(s.text||'')}</div>`}</div>
 ${s.image_url&&s.text?`<div class="vcap">${richText(s.text)}</div>`:''}
 ${uid===me.id
  ?`<div class="vfoot own"><button class="veye" id="vEye" aria-label="Dekhne walon ki list">${eyeBtnHtml(s.id)}</button>
    <button class="vshare" id="vShare" aria-label="Share">${ic('share',22)}</button></div>`
  :isFriend
  ?`<div class="vfoot"><button class="vheart${liked?' on':''}" id="vHeart" aria-label="Like karo">${liked?'❤️':'🤍'}<span>${myLikers.length||''}</span></button>
    <input id="vReply" placeholder="Reply bhejo…">
    <button class="sendbtn" id="vSend" style="width:46px;height:46px">${ic('send',21)}</button></div>`
  :`<div class="vfoot own"><button class="vheart${liked?' on':''}" id="vHeart" aria-label="Like karo">${liked?'❤️':'🤍'}<span>${myLikers.length||''}</span></button>
    <button class="vfriend" id="vFriend" ${rel==='sent'||(rel==='none'&&reqPriv!=='sab')?'disabled':''}>
    ${rel==='sent'?'⏳ Request bheji hui hai':rel==='incoming'?' Dost banao — request aayi hai'
     :reqPriv==='koi'?' Ye banda request nahi leta':reqPriv==='dost'?' Sirf doston ke liye'
     :' Dost banao, phir reply karo'}</button></div>`}
 <div class="heartfly" id="heartFly"></div>
 <div class="tapzone" id="tapPrev" style="left:0"></div><div class="tapzone" id="tapMid" style="left:32%;width:36%"></div><div class="tapzone" id="tapNext" style="right:0"></div>`;
 closeViewer(true);document.body.append(v);
 /* Viewer khulte hi peeche walay thumbnail videos ki download band karo,
    taake poori speed asal status video ko mile (lip-sync/buffering fix) */
 document.querySelectorAll('.stthumb video').forEach(tv=>{try{tv.pause();tv.removeAttribute('src');tv.load()}catch(e){}});
 /* v41: apna status kholo aur likes hon to laal dil beech se upar udte hain (v20 jaisa) */
 if(uid===me.id&&myLikers.some(x=>x.user_id!==me.id)){
  setTimeout(()=>{if(document.body.contains(v))heartBurst(v,false)},600);}
 const bar=v.querySelector('#bar'+idx);
 const next=()=>{if(v.dataset.done)return;v.dataset.done='1';idx+1<list.length?statusViewer(uid,list,idx+1):(closeViewer(),render())};
 const prev=()=>{idx>0?statusViewer(uid,list,idx-1):statusViewer(uid,list,0)};
 let vid=v.querySelector('#vVid'),paused=false,holdT=null,held=false,startX=0,startY=0,swiped=false;
 /* Photo/text (purane status) ke liye 5 second wala timer, hold par rukta hai */
 let remain=5000,timerStart=0;
 const armTimer=()=>{if(isVid)return;timerStart=Date.now();
  if(bar){bar.style.transition='none';bar.style.transform='scaleX('+((5000-remain)/5000)+')';
   requestAnimationFrame(()=>{bar.style.transition=`transform ${remain}ms linear`;bar.style.transform='scaleX(1)'})}
  viewerTimer=setTimeout(next,remain)};
 const pauseAll=()=>{if(paused)return;paused=true;clearTimeout(viewerTimer);
  if(!isVid)remain=Math.max(0,remain-(Date.now()-timerStart));
  if(vid&&!vid.paused)vid.pause();
  if(bar&&!isVid){const m=new DOMMatrixReadOnly(getComputedStyle(bar).transform);bar.style.transition='none';bar.style.transform='scaleX('+Math.max(0,m.a)+')'}};
 let resumeVideo=null;
 const resumeAll=()=>{if(!paused)return;paused=false;
  if(vid){resumeVideo?resumeVideo():vid.play().catch(()=>{})}else armTimer()};
 if(isVid&&vid){
  /* Lip-sync fix v17 (GupShup wala tareeqa): video pehle POORI download
     (progress % ke saath), phir blob se awaaz ke saath play. Streaming par
     phone ki VFR/HEVC video mein awaaz peeche reh jati thi. Muted-autoplay
     wala rasta bhi khatam — play na ho to bara tap-to-play button aayega. */
  const startAt=meta.s||0,endAt=meta.e||0;
  const mb=v.querySelector('#vMute'),tapBtn=v.querySelector('#vTapPlay');
  vid.playbackRate=1;vid.defaultPlaybackRate=1;
  vid.muted=!!(meta.ov&&meta.ov.mute);
  ovMusicPlay(meta.ov,vid,v);
  vid.addEventListener('ratechange',()=>{if(vid.playbackRate!==1)vid.playbackRate=1});
  let begun=false,seekDone=startAt<=0.05,srcReady=false;
  const showSpin=()=>{}; /* v25: koi loading screen nahi */
  let muteApplied=false;
  const tryPlay=()=>{if(paused||!srcReady)return;
   if(!muteApplied){muteApplied=true;vid.muted=!!(meta.ov&&meta.ov.mute)}
   if(mb)mb.innerHTML=ic(vid.muted?'mute':'volume',20);
   const pr=vid.play();
   if(pr&&pr.catch)pr.catch(()=>{if(tapBtn)tapBtn.style.display='grid'});};
  if(tapBtn)tapBtn.onclick=e=>{e.stopPropagation();tapBtn.style.display='none';
   paused=false;tryPlay()};
  const begin=()=>{if(begun||!srcReady)return;begun=true;
   if(!seekDone){
    const onSeeked=()=>{vid.removeEventListener('seeked',onSeeked);seekDone=true;tryPlay()};
    vid.addEventListener('seeked',onSeeked);
    try{vid.currentTime=startAt}catch(e){seekDone=true;tryPlay()}
    setTimeout(()=>{if(!seekDone){seekDone=true;tryPlay()}},2500);
   }else tryPlay();};
  resumeVideo=()=>{begun?tryPlay():begin()};
  const setSrc=url=>{if(!document.body.contains(vid))return;
   srcReady=true;vid.src=url;begin();};
  /* v25 direct play: cached blob ho to woh, warna seedha stream.
     Background mein blob cache bharo taake dobara/next instant ho. */
  /* v42: apna just-posted status local file se direct (pending blob URL),
     cached ho to blob, warna sirf stream. Pehle stream + poori download
     aik saath chalti thi — wohi lag/buffer ki bari wajah thi. */
  if(s.pending||statusBlobCache.has(s.id))setSrc(s.pending?statusBaseUrl(s):statusBlobCache.get(s.id));
  else setSrc(statusBaseUrl(s));
  const nx=list[idx+1];
  if(nx&&isVideoStatus(nx)&&!nx.pending&&!statusBlobCache.has(nx.id))
   setTimeout(()=>{if(document.body.contains(v))downloadStatusBlob(nx,null,undefined).catch(()=>{})},4000);
  /* waiting par bhi koi spinner nahi — video khud aage badhegi */
  vid.addEventListener('playing',markViewed,{once:true});
  vid.ontimeupdate=()=>{const end=endAt||vid.duration||0,span=Math.max(0.1,end-startAt);
   if(bar)bar.style.transform='scaleX('+Math.min(1,Math.max(0,(vid.currentTime-startAt)/span))+')';
   if(endAt&&vid.currentTime>=endAt){vid.pause();next()}};
  vid.onended=()=>{if(!endAt)next()};
  if(mb){mb.innerHTML=ic(vid.muted?'mute':'volume',20);
   mb.onclick=e=>{e.stopPropagation();vid.muted=!vid.muted;
    mb.innerHTML=ic(vid.muted?'mute':'volume',20)}}
 }else{
  const imgEl=v.querySelector('.vbody img');
  if(imgEl){if(imgEl.complete&&imgEl.naturalWidth)markViewed();
   else imgEl.addEventListener('load',markViewed,{once:true})}
  else setTimeout(()=>{if(document.body.contains(v))markViewed()},1200);
  armTimer();
 }
 /* Tap = agla/pichla · daba kar rakho = pause · neeche swipe = band */
 v.querySelectorAll('.tapzone').forEach(z=>{
  z.onpointerdown=e=>{startX=e.clientX;startY=e.clientY;held=false;swiped=false;
   holdT=setTimeout(()=>{held=true;pauseAll()},220)};
  z.onpointermove=e=>{const dy=e.clientY-startY,dx=e.clientX-startX;
   if(dy>70&&Math.abs(dy)>Math.abs(dx)*1.4&&!swiped){swiped=true;clearTimeout(holdT);
    closeViewer();render()}
   /* v82: apne status par upar swipe = dekhne walon ki list */
   if(dy<-70&&Math.abs(dy)>Math.abs(dx)*1.4&&!swiped&&uid===me.id){swiped=true;clearTimeout(holdT);
    const eb=v.querySelector('#vEye');if(eb)eb.click()}};
  z.onpointerup=()=>{clearTimeout(holdT);if(swiped)return;
   if(held){held=false;resumeAll();return}
   if(z.id==='tapPrev')prev();else if(z.id==='tapNext')next();
   else{ /* beech mein double-tap = like + bara heart; single tap = pause/play */
    const nowT=Date.now();
    if(uid!==me.id&&nowT-(v._lastMidTap||0)<320){
     v._lastMidTap=0;clearTimeout(v._midTapT);
     heartBurst(v,true);
     const hb=v.querySelector('#vHeart');
     if(hb&&!iLiked(s.id)){v._fromDouble=1;hb.click();v._fromDouble=0}
    }else{v._lastMidTap=nowT;
     clearTimeout(v._midTapT);
     v._midTapT=setTimeout(()=>{paused?resumeAll():pauseAll()},330)}}};
  z.onpointercancel=()=>{clearTimeout(holdT);if(held){held=false;resumeAll()}};
 });
 v.querySelector('#vBack').onclick=()=>{closeViewer();render()};
 const vw=v.querySelector('#vWho');if(vw)vw.onclick=()=>{closeViewer();uid===me.id?addStatusSheet():openCreatorProfile(uid)};
 const vmenu=v.querySelector('#vMenu');
 if(vmenu)vmenu.onclick=()=>{pauseAll();
  sheet(`${vid?`<button class="setrow" id="vmMute"><span class="grow"><div class="t">${vid.muted?'Unmute':'Mute'}</div></span></button>`:''}
  ${uid===me.id||iAmAdmin()?'<button class="setrow" id="vmDel"><span class="grow"><div class="t" style="color:#ff8fa0">Delete</div></span></button>':''}
  ${uid!==me.id?`<button class="setrow" id="vmReport"><span class="grow"><div class="t">Report karo</div></span></button>
  <button class="setrow" id="vmBlock"><span class="grow"><div class="t">${blocks.includes(uid)?'Unblock Karo':'Block Karo'}</div></span></button>`:''}
  <button class="btn ghost" id="vmClose" style="margin-top:10px">Band Karo</button>`,()=>{
   $('#vmClose').onclick=()=>{closeSheet();resumeAll()};
   const mm=$('#vmMute');if(mm)mm.onclick=()=>{closeSheet();if(vid)vid.muted=!vid.muted;resumeAll()};
   const dd=$('#vmDel');if(dd)dd.onclick=async()=>{closeSheet();closeViewer();render();
    if(await deleteStatusRow(s)){render();toast('Status delete ho gaya ')}};
   const rp=$('#vmReport');if(rp)rp.onclick=async()=>{closeSheet();await reportUser(uid);resumeAll()};
   const bl=$('#vmBlock');if(bl)bl.onclick=()=>{closeSheet();closeViewer();blockUser(uid)}})};
 const heart=v.querySelector('#vHeart');
 if(heart)heart.onclick=async e=>{e.stopPropagation();
  if(!likesOk)return toast(' Like wala option jald aa raha hai');
  const was=iLiked(s.id);
  if(was){statusLikes=statusLikes.filter(x=>!(x.status_id===s.id&&x.user_id===me.id))}
  else statusLikes.push({status_id:s.id,user_id:me.id,created_at:new Date().toISOString()});
  const now=iLiked(s.id),cnt=likesFor(s.id).length;
  heart.classList.toggle('on',now);heart.classList.remove('pop');void heart.offsetWidth;heart.classList.add('pop');
  if(now&&!v._fromDouble)heartBurst(v,false);
  heart.innerHTML=(now?'❤️':'🤍')+'<span>'+(cnt||'')+'</span>';
  const q=was?sb.from('status_likes').delete().eq('status_id',s.id).eq('user_id',me.id)
             :sb.from('status_likes').insert({status_id:s.id,user_id:me.id});
  const{error}=await q;
  if(error){
   if(was)statusLikes.push({status_id:s.id,user_id:me.id,created_at:new Date().toISOString()});
   else statusLikes=statusLikes.filter(x=>!(x.status_id===s.id&&x.user_id===me.id));
   const now2=iLiked(s.id),cnt2=likesFor(s.id).length;
   heart.classList.toggle('on',now2);
   heart.innerHTML=(now2?'❤️':'🤍')+'<span>'+(cnt2||'')+'</span>';
   if(/status_likes|does not exist|schema cache/i.test(error.message||''))likesOk=false;
   toast(' Like nahi hua, dobara try karo');
  }};
 const eye=v.querySelector('#vEye');
 if(eye){/* v82: apna status khultay hi taaza views lao, count foran sahi dikhe */
  (async()=>{try{const[vs,ls]=await Promise.all([
    sb.from('status_views').select('*').eq('status_id',s.id),
    sb.from('status_likes').select('*').eq('status_id',s.id)]);
   if(!vs.error){statusViews=statusViews.filter(x=>x.status_id!==s.id).concat(vs.data||[]);viewsOk=true}
   if(!ls.error){statusLikes=statusLikes.filter(x=>x.status_id!==s.id).concat(ls.data||[]);likesOk=true}
   if(document.body.contains(eye))eye.innerHTML=eyeBtnHtml(s.id);}catch(e){}})();}
 if(eye)eye.onclick=async()=>{pauseAll();
  /* Taaza views/likes server se lao, phir sheet viewer ke UPAR foran kholo */
  try{
   const[vs,ls]=await Promise.all([
    sb.from('status_views').select('*').eq('status_id',s.id),
    sb.from('status_likes').select('*').eq('status_id',s.id)]);
   if(!vs.error){statusViews=statusViews.filter(x=>x.status_id!==s.id).concat(vs.data||[]);viewsOk=true}
   if(!ls.error){statusLikes=statusLikes.filter(x=>x.status_id!==s.id).concat(ls.data||[]);likesOk=true}
  }catch(e){}
  {const seen=seenLikeKeys();
   myLikeRows().filter(x=>x.status_id===s.id).forEach(x=>seen.add(likeKey(x)));
   try{localStorage.setItem('gupshup_likes_seen_'+me.id,JSON.stringify([...seen].slice(-300)))}catch(e){}
   refreshLikeBadge();}
  const viewers=viewsFor(s.id),likers=likesFor(s.id);
  const likerIds=new Set(likers.map(x=>x.user_id));
  const onlySeen=viewers.filter(x=>!likerIds.has(x.viewer_id));
  const personRow=(uid2,when,icon)=>{const vp=profiles[uid2];
   return `<button class="row" data-eyeuser="${uid2}" style="margin:0 0 8px;width:100%;text-align:left">${av(vp)}<div class="grow">
    <div class="name">${esc(vp?.name||'User')}</div>
    <div class="preview">@${esc(vp?.username||'')} · ${time(when)} · ${agoRoman(when)}</div></div><span class="eyeicon">${icon}</span></button>`};
  sheet(`<h3 class="eyeh">${ic('eye',22)} ${viewers.length} Views · <span class="veyeheart">${ic('heartfill',18)}</span> ${likers.length} likes</h3>
  <div class="secttl wa">Dekha + Like kiya (${likers.length})</div>
  ${!likesOk?'<p class="small muted">Like wala option jald aa raha hai.</p>'
   :likers.length?likers.map(x=>personRow(x.user_id,x.created_at,`<span class="veyeheart">${ic('heartfill',19)}</span>`)).join('')
   :'<p class="small muted">Abhi kisi ne like nahi kiya.</p>'}
  <div class="secttl wa">Sirf dekha (${onlySeen.length})</div>
  ${!viewsOk?'<p class="small muted">Dekhne walon ki list abhi on nahi hui.</p>'
   :onlySeen.length?onlySeen.map(x=>personRow(x.viewer_id,x.viewed_at,ic('eye',20))).join('')
   :viewers.length?'<p class="small muted">Baaki sab ne like bhi kiya hai.</p>'
   :'<p class="small muted">Abhi kisi ne nahi dekha. Status 24 ghante rahega.</p>'}
  <button class="btn ghost" id="eyeClose" style="margin-top:12px">Band Karo</button>`,
  ()=>{$('#eyeClose').onclick=()=>{closeSheet();resumeAll()};
   document.querySelectorAll('[data-eyeuser]').forEach(b=>b.onclick=()=>{
    closeSheet();closeViewer();openCreatorProfile(b.dataset.eyeuser)})});};
 const vshare=v.querySelector('#vShare');
 if(vshare)vshare.onclick=async e=>{e.stopPropagation();pauseAll();
  const url=location.origin+location.pathname+'?status='+encodeURIComponent(me.id);
  try{if(navigator.share)await navigator.share({title:'GupShup',text:'GupShup par mera status dekho',url});
   else{await navigator.clipboard.writeText(url);toast('Link copy ho gaya')}}catch(err){}
  resumeAll()};
 const fr=v.querySelector('#vFriend');
 if(fr)fr.onclick=async()=>{pauseAll();
  if(rel==='incoming'){
   const f=allFriendships.find(x=>x.requester===uid&&x.addressee===me.id&&x.status==='pending');
   if(f)await sb.from('friendships').update({status:'accepted'}).eq('id',f.id);
   await loadAll();closeViewer();toast('Dost ban gaya  Ab reply kar sakte ho');openStatus(uid);return}
  const{error}=await sb.from('friendships').insert({requester:me.id,addressee:uid});
  if(error){toast(error.message);resumeAll();return}
  await loadAll();fr.disabled=true;fr.textContent='⏳ Request bheji hui hai';
  toast('Friend request bhej di ');resumeAll()};
 const inp=v.querySelector('#vReply');
 if(inp){inp.onfocus=pauseAll;inp.onblur=resumeAll;
  v.querySelector('#vSend').onclick=async()=>{
   const body=inp.value.trim();if(!body)return;
   closeViewer();await openChat(uid);
   const cid=view&&view.id;
   if(!cid)return toast('Chat nahi khuli, dobara try karo');
   const snip=(s.text||'Video status').replace(/[|\n]/g,' ').slice(0,90);
   const{error}=await sb.from('messages').insert(
    {conversation_id:cid,sender:me.id,body:'[reply]Status|'+snip+'\n'+body});
   if(error)return toast('Reply nahi gaya, dobara try karo');
   loadMessages()}}
}
function closeViewer(keep){clearTimeout(viewerTimer);
 if(viewerAbort){try{viewerAbort.abort()}catch(e){}viewerAbort=null}
 const vv=$('#viewer video');if(vv){try{vv.pause();vv.removeAttribute('src');vv.load()}catch(e){}}
 $('#viewer')?.remove()}
/* ---------- rooms tab (v8 reference style) ---------- */
function scenicArt(kind){
 const sky='<defs><linearGradient id="sk'+kind+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e9bff"/><stop offset=".55" stop-color="#7fd4ff"/><stop offset="1" stop-color="#dff6ff"/></linearGradient><linearGradient id="gr'+kind+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#37d95f"/><stop offset="1" stop-color="#067a33"/></linearGradient></defs><rect width="400" height="150" fill="url(#sk'+kind+')"/><g fill="#ffffff" opacity=".92"><ellipse cx="52" cy="28" rx="34" ry="11"/><ellipse cx="78" cy="22" rx="24" ry="10"/><ellipse cx="330" cy="24" rx="38" ry="11"/><ellipse cx="356" cy="18" rx="24" ry="9"/></g>';
 const hills='<path d="M0 118 Q70 88 150 112 T400 104 V150 H0z" fill="url(#gr'+kind+')"/><path d="M0 134 Q110 112 220 130 T400 126 V150 H0z" fill="#045c28" opacity=".75"/>';
 if(kind==='city')return `<svg class="scenic" viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sky}
  <path d="M215 96 L292 34 L345 82 L378 52 L400 78 V150 H215z" fill="#5b7fa6" opacity=".8"/><path d="M292 34 L312 56 L292 62 L276 50z" fill="#fff"/>
  <g><rect x="34" y="52" width="30" height="76" rx="4" fill="#b5793f"/><rect x="104" y="52" width="30" height="76" rx="4" fill="#b5793f"/>
  <path d="M30 54h38l-5-14H35zM100 54h38l-5-14h-28z" fill="#8a5527"/><rect x="60" y="66" width="48" height="62" fill="#c98d4b"/>
  <path d="M58 66h52l-6-12H64z" fill="#8a5527"/><path d="M72 128v-30a12 14 0 0 1 24 0v30z" fill="#3a2412"/>
  <g fill="#5e3c1c"><rect x="44" y="66" width="9" height="14" rx="4"/><rect x="115" y="66" width="9" height="14" rx="4"/><rect x="78" y="72" width="12" height="9"/></g></g>
  <g fill="#0a8a3c"><circle cx="18" cy="116" r="17"/><circle cx="152" cy="118" r="19"/><circle cx="182" cy="126" r="14"/></g>${hills}</svg>`;
 if(kind==='pak')return `<svg class="scenic" viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sky}
  <g><rect x="26" y="18" width="5" height="112" fill="#e8eef4"/><path d="M31 20 Q78 8 122 24 V76 Q78 60 31 72z" fill="#046a38"/><path d="M31 20 Q48 15 58 17 V66 Q44 66 31 72z" fill="#fff"/>
  <path d="M94 34a17 17 0 1 0 10 30 13.5 13.5 0 1 1-10-30z" fill="#fff"/><path d="M108 36l2.4 5.4 5.8.6-4.3 3.9 1.2 5.7-5.1-3-5.1 3 1.2-5.7-4.3-3.9 5.8-.6z" fill="#fff"/></g>
  <g fill="#d9c9a8"><path d="M168 128 L184 34 L192 16 L200 34 L216 128z"/><path d="M158 128h68l-8-12h-52z"/><path d="M184 62h16M180 88h24" stroke="#a98f5f" stroke-width="4"/></g>
  <g fill="#0a8a3c"><circle cx="238" cy="118" r="20"/><circle cx="372" cy="112" r="24"/><circle cx="338" cy="126" r="16"/></g>${hills}</svg>`;
 return `<svg class="scenic" viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sky}
  <circle cx="86" cy="76" r="58" fill="#1b9be0"/><path d="M40 52q24-18 44-4-8 16-30 14-18 12-24 2 2-8 10-12zM96 92q26-8 34 10-14 20-36 12-12-10 2-22zM52 104q14 16 34 12-10 12-26 4z" fill="#35c759"/>
  <ellipse cx="86" cy="76" rx="58" ry="20" fill="none" stroke="#bfe9ff" stroke-width="2" opacity=".7"/><ellipse cx="86" cy="76" rx="22" ry="58" fill="none" stroke="#bfe9ff" stroke-width="2" opacity=".55"/>
  <g fill="#274b73"><path d="M150 128 L168 62 L186 128h-10l-8-34-8 34z"/><path d="M164 96h8M160 112h16" stroke="#7fd4ff" stroke-width="3"/>
  <rect x="206" y="58" width="17" height="70"/><path d="M203 58h23l-11-20z"/><circle cx="214" cy="72" r="6" fill="#fff"/>
  <path d="M238 128a26 20 0 0 1 52 0z"/><rect x="246" y="104" width="36" height="24"/></g>
  <path d="M322 34l34-12-8 10 14 3-16 6-6 12-5-11-18 4 12-9z" fill="#fff" opacity=".95"/>${hills}</svg>`;
}
function topPills(active){
 const t=[['chats','chat','Chats'],['status','status','Status'],['rooms','rooms','Rooms'],['settings','gear','Settings']];
 return `<div class="toppills">${t.map(([k,i,l])=>`<button data-pill="${k}" class="${active===k?'on':''}">${ic(i,20)}<span>${l}</span></button>`).join('')}</div>`;
}
function bindPills(){document.querySelectorAll('[data-pill]').forEach(b=>b.onclick=()=>{tab=b.dataset.pill;view=null;render()})}
function renderRooms(){
 const city=me.city;
 const all=Object.values(profiles).filter(p=>p.name!=='Deleted User'
  &&!(p.settings&&p.settings.deleted)&&!blocks.includes(p.id)&&!blockedBy.includes(p.id));
 const membersOf=kind=>kind==='city'?all.filter(p=>normCity(p.city)===normCity(city)):all;
 const own=ownerProfile();
 const roomCard=(id,name,tagline,kind)=>{
  const mem=membersOf(kind),on=mem.filter(p=>online(p.id)).length;
  const faces=mem.slice(0,4).map(p=>`<span class="face">${av(p,'sm')}</span>`).join('');
  const meta=roomMeta[id]||{},img=meta.photo_url||(kind==='city'?'assets/room-city.jpg':kind==='pak'?'assets/room-pakistan.jpg':'assets/room-world.jpg');
  const title=meta.title&&meta.title!==name+' Room'?meta.title:null;
  return `<button class="bigroom" data-room="${esc(id)}" data-title="${esc(meta.title||name+' Room')}">
   <div class="bigroom-art"><img class="roomphoto" src="${esc(img)}" alt="" onerror="this.remove()">${scenicArt(kind)}<div class="bigroom-shade"></div>
    <div class="bigroom-txt"><div class="bigroom-name">${title?esc(title):esc(name)+'<span>Room</span>'}</div>
    <div class="bigroom-tag">${esc(descClean(meta.description)||tagline)}</div></div>
    <span class="joinroom">Join Room ›</span></div>
   <div class="bigroom-foot"><span class="memcount">${ic('rooms',19)} ${mem.length} Members</span>
    ${own?`<span class="roomowner"> Owner: ${esc(own.name)}</span>`:''}
    <span class="faces">${faces}</span><span class="footdiv"></span>
    <span class="onnow"><i></i>Online Now <b>${on}</b></span></div></button>`};
 const chips=[['trending',' All'],['friends',' Friends'],['gaming',' Gaming'],['music',' Music'],['fun',' Fun']];
 const myG=groups.filter(g=>myGroups.includes(g.id));
 const kw={trending:'',friends:'friend dost',gaming:'gaming game cricket',music:'music gana',fun:'fun maza'};
 const shown=(!groupChip||groupChip==='trending')?myG:myG.filter(g=>{const hay=(g.name+' '+(g.description||'')).toLowerCase();
   return kw[groupChip].split(' ').some(w=>w&&hay.includes(w))});
 const coverGrads=['linear-gradient(140deg,#0a7a4a,#063a5c)','linear-gradient(140deg,#7a2e8a,#1a0b3a)','linear-gradient(140deg,#0b4a9a,#041a3a)','linear-gradient(140deg,#b35c0a,#3a1604)','linear-gradient(140deg,#0a6d6d,#042a2a)','linear-gradient(140deg,#8a1a3a,#2a0412)'];
 const gcard=g=>{const last=lastByGroup[g.id],mem=(groupMembers[g.id]||[]).length,un=unreadByGroup[g.id]||0;
  let h=0;for(const c of g.id)h=(h*31+c.charCodeAt(0))%997;
  const sender=last?(last.sender===me.id?(LANG==='ur'?'Tum':'You'):(profiles[last.sender]?.name||'').split(' ')[0]):'';
  return `<button class="gcard" data-gopen="${g.id}" data-gtitle="${esc(g.name)}">
   <div class="gcover" style="background:${g.color?`linear-gradient(140deg,${esc(g.color)},#04101f)`:coverGrads[h%coverGrads.length]}">
    ${/^https?:\/\//.test(g.icon||'')?`<img class="gcover-img" src="${esc(g.icon)}" alt="">`:`<span class="gcover-ic">${esc(g.icon||'')}</span>`}<span class="gcover-dots"></span></div>
   <div class="gbody"><span class="gav">${gav(g)}</span>
    <span class="gmeta"><span class="gname">${esc(g.name)}</span>
    <span class="gmemrow"><span class="gmem"> ${mem} Members</span>${last?`<span class="gtime">${listTime(last.created_at)}</span>`:''}</span>
    <span class="glastrow"><span class="glast">${last?esc(sender+': ')+esc(mediaLabel(last.body)):(LANG==='ur'?'Abhi koi message nahi':'No messages yet')}</span>${un?`<span class="gbadge">${un}</span>`:''}</span></span>
   </div></button>`};
 shell(`${topPills('rooms')}
 ${roomCard(cityRoomId(city),normCity(city),'Talk • Make Friends • Enjoy','city')}
 ${roomCard('pakistan','Pakistan','Unity • Friendship • Fun','pak')}
 ${roomCard('world','World','Global Friends • Real Talk • Fun','world')}
 <div class="pophead"><span> My Groups</span><button id="seeAll">See All ›</button></div>
 <div class="popchips">${chips.map(([k,l])=>`<button data-chip="${k}" class="${groupChip===k?'on':''}">${l}</button>`).join('')}</div>
 <button class="newgroupbanner" id="createGroup"><span class="ngic">${ic('rooms',30)}<i>+</i></span>
  <span class="grow"><b>Create New Group</b><span>Start a new group with friends</span></span>
  <span class="joinroom">Create Group ›</span></button>
 <div class="secttl" id="groupsSect">Groups </div>
 ${shown.length?`<div class="ggrid">${shown.map(gcard).join('')}</div>`
  :`<div class="small muted" style="text-align:center;padding:6px 20px 16px">${myG.length?'Is qisam ka koi group nahi hai.':'Abhi koi group nahi — upar se pehla group banao.'}</div>`}`,
 '',{noAdd:true});
 bindPills();
 document.querySelectorAll('[data-room]').forEach(b=>b.onclick=async()=>{
  const banRow=banOf('room',b.dataset.room,me.id,['ban']);
  const kickRow=banOf('room',b.dataset.room,me.id,['kick']);
  if(banRow)return toast('Tumhein is room se ban kiya gaya hai ');
  if(kickRow){
   const age=kickRow.created_at?Date.now()-new Date(kickRow.created_at).getTime():0;
   if(age<10*60*1000)return toast('Tumhein is room se nikala gaya hai, thodi dair baad wapas aa sakte ho ');
   try{await sb.from('admin_bans').delete().eq('scope','room')
    .eq('scope_id',String(b.dataset.room)).eq('user_id',me.id).eq('kind','kick');
    adminBans=adminBans.filter(x=>x!==kickRow)}catch(e){}
  }
  if(b.dataset.room.startsWith('city:')&&!roomMeta[b.dataset.room])
   await sb.from('rooms').upsert({id:b.dataset.room,title:b.dataset.title,kind:'city'},
    {onConflict:'id',ignoreDuplicates:true});
  view={kind:'room',id:b.dataset.room,title:b.dataset.title};renderView()});
 document.querySelectorAll('[data-chip]').forEach(b=>b.onclick=()=>{
  groupChip=groupChip===b.dataset.chip?'':b.dataset.chip;renderRooms();
  setTimeout(()=>$('#groupsSect')?.scrollIntoView({behavior:'smooth'}),60)});
 $('#seeAll').onclick=()=>{groupChip='';renderRooms();
  setTimeout(()=>$('#groupsSect')?.scrollIntoView({behavior:'smooth'}),60)};
 $('#createGroup').onclick=()=>newGroupView([]);
 document.querySelectorAll('[data-gopen]').forEach(b=>b.onclick=()=>{
  view={kind:'group',id:b.dataset.gopen,title:b.dataset.gtitle};renderView()});
}
/* ---------- settings tab (v10 GupShup style) ---------- */
const DEFSET={
 privacy:{photo:'sab',about:'sab',online:'sab',status:'sab',statusSet:false,statusExclude:[],statusOnly:[],requests:'sab',groups:'dost',readReceipts:true,hideFollowing:false,privateAccount:false,closeFriends:[],comments:'sab',mentions:'sab',downloads:true,likedVideos:'koi',viewers:true,discoverable:true,silenceUnknown:false,restricted:false,commentFilter:false,defaultDisappear:0},
 notifications:{messages:true,groups:true,rooms:false,requests:true,likes:true,comments:true,followers:true,mentions:true,reactions:true,statusNew:true,videoLikes:true,commentLikes:true,saves:true,shares:true,reposts:true,onlineFriends:true,calls:true,quietOn:false,quietFrom:'23',quietTo:'7',sound:true,tone:'tez',vibration:true,vibPattern:'tez',preview:true,phone:false},
 chats:{theme:'dark',wallpaper:'doodle',wpDim:15,homeWallpaper:null,homeWpDim:null,chatWallpaper:null,chatWpDim:null,fontSize:'normal',enterToSend:true,mediaAuto:true,playbackAuto:true,playbackMute:false,dataSaver:false,reduceMotion:false,screenLimit:0,uploadHQ:true},
 roomsMuted:{city:false,pakistan:false,world:false}};
function settings(){
 const s=(me&&me.settings)||{};
 const out={};
 for(const k of Object.keys(DEFSET))out[k]={...DEFSET[k],...(s[k]||{})};
 /* v72: purane user ki halki/slow setting ek dafa tez loud par le aao */
 if(!(s.notifications&&s.notifications.v72loud)){
  out.notifications.tone='tez';out.notifications.vibPattern='tez';
  out.notifications.sound=true;out.notifications.vibration=true;out.notifications.preview=true;}
 if(s.deleted)out.deleted=true;
 return out;
}
async function saveSettings(s){
 s.notifications.v72loud=true;
 const clean={privacy:s.privacy,notifications:s.notifications,chats:s.chats,roomsMuted:s.roomsMuted,devices:(me&&me.settings&&me.settings.devices)||[]};
 if(me)me.settings=clean;
 try{
  swKvSet('vib',vibPattern(clean.notifications&&clean.notifications.vibPattern));
  swKvSet('notifPrefs',{sound:clean.notifications.sound!==false,
   vibration:clean.notifications.vibration!==false,
   preview:clean.notifications.preview!==false,lang:LANG});
  swKvSet('lang',LANG);
 }catch(e){}
 const{error}=await sb.from('profiles').update({settings:clean}).eq('id',me.id);
 if(error)toast('Setting save nahi hui, dobara try karo');
 return !error;
}
/* Privacy gate: dusre ki setting ke mutabiq photo/about/online/status dikhao ya chhupao */
function privOf(p){return {...DEFSET.privacy,...((p&&p.settings&&p.settings.privacy)||{})}}
function hideFollowingOf(p){return !!privOf(p).hideFollowing}
/* Status kis kis ko dikhe (v15): sab / dost / exclude (kuch logon ko chhupao) / only (sirf in logon ko) / koi */
function statusAudienceOf(p){
 const pr=privOf(p);
 let mode=pr.statusAudience;
 if(!mode){ /* purani setting se samjho: v14 se pehle default zabardasti 'dost' tha, user ne chuna nahi tha = sab */
  mode=(pr.status==='dost'&&pr.statusSet)?'dost':pr.status==='koi'?'koi':'sab';}
 return{mode,exclude:Array.isArray(pr.statusExclude)?pr.statusExclude:[],
  only:Array.isArray(pr.statusOnly)?pr.statusOnly:[]};
}
function audienceLabel(a){
 if(a.mode==='dost')return 'Friends';
 if(a.mode==='exclude')return LANG==='ur'?('All, '+a.exclude.length+' logon ko chhupa hai'):('All, hidden from '+a.exclude.length+(a.exclude.length===1?' person':' people'));
 if(a.mode==='only')return 'Selected friends ('+a.only.length+')';
 if(a.mode==='close')return 'Close Friends';
 if(a.mode==='koi')return LANG==='ur'?'Kisi ko nahi dikhega':'No one will see it';
 return 'All';
}
async function saveStatusAudience(mode,exclude,only){
 const cur=settings();
 cur.privacy.statusAudience=mode;
 cur.privacy.statusExclude=exclude||[];
 cur.privacy.statusOnly=only||[];
 cur.privacy.statusSet=true;
 /* purani app version ke liye qareebi setting: exclude/only par sirf dost (zyada mehfooz) */
 cur.privacy.status=mode==='koi'?'koi':mode==='sab'?'sab':'dost';
 await saveSettings(cur);
 toast('Status privacy save ho gayi: '+audienceLabel(statusAudienceOf(me)));
}
function statusAudienceSheet(onDone){
 const cur=statusAudienceOf(me);
 const opts=[['sab','All','App ke sab logon ko status show hoga, dost ho ya na ho'],
  ['dost','Friends','Sirf doston ko status show hoga'],
  ['only','Selected friends','Sirf chune hue doston ko status show hoga'],
  ['close','Close Friends','Sirf tumhari Close Friends list walon ko status show hoga'],
  ['exclude','Kuch logon ko chhupao','Sab ko show hoga, jin logon ko chuno ge woh nahi dekhenge'],
  ['koi','Kisi ko nahi','Status koi nahi dekhega']];
 const finish=()=>{closeSheet();if(onDone)onDone();else render()};
 const showOpts=()=>sheet(`<h3>Status kis ko show ho?</h3>
  <p class="small muted" style="margin:-6px 0 10px">Abhi: <b>${esc(audienceLabel(cur))}</b>. Jo chuno ge, status sirf unhi ko show hoga.</p>
  ${opts.map(([v,t,d])=>`<button class="setrow" data-aud="${v}"><span class="grow">
   <div class="t">${t}</div><div class="d">${d}</div></span>
   <span class="radio ${cur.mode===v?'on':''}"></span></button>`).join('')}
  <button class="btn ghost" id="audClose" style="margin-top:12px">Band Karo</button>`,()=>{
  $('#audClose').onclick=finish;
  document.querySelectorAll('[data-aud]').forEach(b=>b.onclick=async()=>{
   const mode=b.dataset.aud;
   if(mode==='exclude'||mode==='only')return pickPeople(mode);
   await saveStatusAudience(mode,cur.exclude,cur.only);finish();
  });});
 const pickPeople=mode=>{
  const sel=new Set(mode==='exclude'?cur.exclude:cur.only);
  const fids=friendIds();
  const people=Object.values(profiles).filter(x=>x.id!==me.id&&!blocks.includes(x.id)
   &&(mode!=='only'||fids.includes(x.id)))
   .sort((a,b)=>((fids.includes(b.id)?1:0)-(fids.includes(a.id)?1:0))||a.name.localeCompare(b.name));
  sheet(`<h3>${mode==='exclude'?'Kin logon ko chhupana hai?':'Selected friends'}</h3>
   <p class="small muted" style="margin:-6px 0 10px">${mode==='exclude'
     ?'Jin logon ko tick karo ge, unhein tumhara status nahi dikhega. Baaki sab ko dikhega.'
     :'Sirf jin doston ko tick karo ge, unhi ko tumhara status show hoga. Baaki kisi ko nahi.'}</p>
   <div class="searchbar" style="margin:0 0 10px">${ic('search',18)}<input id="audQ" placeholder="Naam ya username likho..."></div>
   <div id="audList" style="max-height:46vh;overflow:auto"></div>
   <button class="btn" id="audSave" style="margin-top:12px"></button>
   <button class="btn ghost" id="audBack" style="margin-top:8px">← Peeche</button>`,()=>{
   const listEl=$('#audList'),saveBtn=$('#audSave');
   const draw=()=>{
    const q=($('#audQ').value||'').toLowerCase();
    const shown=people.filter(x=>!q||x.name.toLowerCase().includes(q)||x.username.toLowerCase().includes(q));
    listEl.innerHTML=shown.length?shown.map(x=>`<button class="setrow" data-pick="${x.id}">${av(x,'sm')}
     <span class="grow"><div class="t">${esc(x.name)}${fids.includes(x.id)?' <span class="green">· dost</span>':''}</div>
     <div class="d">@${esc(x.username)} · ${esc(x.city||'')}</div></span>
     <span class="check ${sel.has(x.id)?'on':''}">${sel.has(x.id)?'':''}</span></button>`).join('')
     :'<p class="small muted" style="padding:14px;text-align:center">Koi banda nahi mila</p>';
    saveBtn.textContent='Save Karo ('+sel.size+' log chune)';
    listEl.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{
     sel.has(b.dataset.pick)?sel.delete(b.dataset.pick):sel.add(b.dataset.pick);draw();});
   };
   $('#audQ').oninput=draw;draw();
   $('#audBack').onclick=showOpts;
   saveBtn.onclick=async()=>{
    if(!sel.size)return toast(mode==='exclude'
     ?'Kam se kam ek banda chuno jis se status chhupana hai'
     :'Kam se kam ek banda chuno jis ko status dikhana hai');
    await saveStatusAudience(mode,mode==='exclude'?[...sel]:cur.exclude,mode==='only'?[...sel]:cur.only);
    finish();};
  });};
 showOpts();
}
function canSee(p,field){
 if(!p||!me||p.id===me.id)return true;
 const pr=privOf(p);let v=pr[field];
 if(field==='status'){
  if(blocks.includes(p.id)||blockedBy.includes(p.id))return false;
  const a=statusAudienceOf(p);
  if(a.mode==='koi')return false;
  if(a.mode==='dost')return friendIds().includes(p.id);
  if(a.mode==='exclude')return !a.exclude.includes(me.id);
  if(a.mode==='only')return a.only.includes(me.id);
  if(a.mode==='close')return (pr.closeFriends||[]).includes(me.id);
  return true;
 }
 if(v==='koi')return false;
 if(v==='dost')return friendIds().includes(p.id);
 return true;
}
function aboutOf(p){return canSee(p,'about')?(p.about||''):''}
/* Ali ka tick rule v81: 1 tick = banda offline, 2 tick = banda online
   message pohanch gaya, 2 BLUE tick = seen kar liya.
   Text, voice, photo, video sab par yehi tick (meta wali jagah sab ki ek hai). */
function tickHtml(m){
 if(!m||!('read_at' in m))return ''; /* group/room: tick nahi */
 const seen=m.read_at&&settings().privacy.readReceipts!==false;
 if(seen)return '<span class="ticks blue" title="Seen kar liya">\u2713\u2713</span>';
 if(m.delivered_at||m.read_at)return '<span class="ticks white" title="Pohanch gaya, banda online hai">\u2713\u2713</span>';
 return '<span class="ticks white one" title="Bhej diya, banda offline hai">\u2713</span>';
}
async function markDelivered(){
 if(!deliveredOk||!me||!sb)return;
 const ids=Object.keys(convs).filter(c=>convs[c].includes(me.id));
 if(!ids.length)return;
 try{
  const{error}=await sb.from('messages').update({delivered_at:new Date().toISOString()})
   .in('conversation_id',ids).neq('sender',me.id).is('delivered_at',null);
  if(error)deliveredOk=false; /* column abhi nahi bana to khamoshi se ruk jao */
 }catch(e){deliveredOk=false}
}
const PRIVLBL=LANG==='ur'?{sab:'Everyone · Sab log',dost:'My friends · Sirf dost',koi:'Nobody · Koi nahi'}:{sab:'Everyone',dost:'My friends',koi:'Nobody'};
/* v51: Monetize — 10,000 followers + 10,00,000 likes par unlock */
const MON_FOLLOWERS=10000,MON_LIKES=1000000;
let monCache=null;
function monCachedStats(){
 if(monCache)return monCache;
 try{const c=JSON.parse(localStorage.getItem('gupshup_mon')||'null');
  if(c&&(!c.uid||!me||c.uid===me.id))return{followers:c.followers||0,likes:c.likes||0}}catch(e){}
 return{followers:0,likes:0}}
async function monetizeStats(){
 if(monCache&&Date.now()-monCache.at<60000)return monCache;
 let followers=0,likes=0;
 try{
  const[fr,vd]=await Promise.all([
   sb.from('follows').select('follower_id',{count:'exact',head:true}).eq('following_id',me.id),
   sb.from('videos').select('id').eq('user_id',me.id).limit(500)]);
  followers=fr.count||0;
  const lt=await sb.from('creator_video_likes')
   .select('video_id',{count:'exact',head:true}).eq('owner_id',me.id);
  if(!lt.error&&lt.count!=null)likes=lt.count;
  else{const ids=(vd.data||[]).map(v=>v.id);
   if(ids.length){const{count}=await sb.from('video_likes')
    .select('video_id',{count:'exact',head:true}).in('video_id',ids);likes=count||0}}
 }catch(e){}
 monCache={followers,likes,at:Date.now()};
 try{localStorage.setItem('gupshup_mon',JSON.stringify({uid:me?me.id:'',followers,likes}))}catch(e){}
 return monCache;
}
function monetizeHtml(st){
 const fp=Math.min(100,st.followers/MON_FOLLOWERS*100),lp=Math.min(100,st.likes/MON_LIKES*100);
 const unlocked=st.followers>=MON_FOLLOWERS&&st.likes>=MON_LIKES;
 const bar=(label,n,target,pct)=>`<div class="monrow"><div class="monlab"><span>${label}</span>
   <b>${fmtN(n)} / ${fmtN(target)}</b></div>
   <div class="monbar"><i style="width:${pct.toFixed(1)}%"></i></div>
   <div class="monleft">${n>=target?' Poora ho gaya':'Abhi '+fmtN(target-n)+' aur chahiye'}</div></div>`;
 return `<div class="monhead"><span class="moncoin"></span>
   <span class="grow"><span class="t">Kamai <em>(Monetize)</em></span>
   <span class="d">${unlocked?' Shartein poori ho gayi hain. Payout abhi on nahi hai':'10,000 followers + 10 lakh likes par channel monetize hoga'}</span></span>
   <span class="monlock">${unlocked?' Shartein poori':' Band'}</span></div>
  ${bar(' Followers',st.followers,MON_FOLLOWERS,fp)}
  ${bar(' Likes',st.likes,MON_LIKES,lp)}`;
}
async function showReports(){
 if(!iAmAdmin())return;
 let rows=[];
 try{
  const{data,error}=await sb.from('reports').select('*')
   .order('created_at',{ascending:false}).limit(100);
  if(error)throw error;
  rows=data||[];
 }catch(e){return toast('Reports nahi khuli, dobara try karo')}
 sheet(`<h3>Reports</h3>
 ${rows.length?rows.map(r=>{const a=profiles[r.reporter],b=profiles[r.reported];
  return `<div class="row" style="margin:0 0 8px;width:100%">${av(b)}
   <div class="grow"><div class="name">${esc(b?.name||'User')} <span class="preview">@${esc(b?.username||'')}</span></div>
   <div class="preview">${esc(a?.name||'User')} ne report kiya · ${agoRoman(r.created_at)}${r.reason?' · '+esc(r.reason):''}</div></div>
   <button class="btn sm" data-repuser="${esc(r.reported)}">Profile</button>
   <button class="btn sm danger" data-repdel="${esc(r.id)}" aria-label="Report delete karo">${ic('trash',17)}</button>
  </div>`}).join('')
  :'<p class="small muted">Abhi koi report nahi hai</p>'}
 <button class="btn ghost" id="repClose" style="margin-top:12px">Band Karo</button>`,()=>{
  $('#repClose').onclick=closeSheet;
  document.querySelectorAll('[data-repuser]').forEach(b=>b.onclick=()=>{
   closeSheet();openCreatorProfile(b.dataset.repuser)});
  document.querySelectorAll('[data-repdel]').forEach(b=>b.onclick=async()=>{
   const{error}=await sb.from('reports').delete().eq('id',b.dataset.repdel);
   if(error)return toast('Report delete nahi hui');
   toast('Report delete ho gayi');showReports()});
 });
}
/* v110: Analytics TikTok Creator tools jaisa — Overview / Videos /
   Followers, 7/28/60 din, asal data ke graph. Likes/comments/shares/
   followers ke timestamps asal hain. Video views ka total counter
   asal hai; roz ke views, profile views aur watch time v110 se
   ginna shuru hotay hain (analytics-v110.sql lagne ke baad server
   par save hongay, us se pehle 0 dikhega — fake number nahi). */
function anSpark(days){
 const max=Math.max(1,...days);
 const pts=days.map((v,i)=>{
  const x=days.length>1?i/(days.length-1)*100:50;
  const y=34-(v/max)*30;return x.toFixed(1)+','+y.toFixed(1)}).join(' ');
 const last=pts.split(' ').pop().split(',');
 return `<svg class="anspark" viewBox="0 0 100 38" preserveAspectRatio="none">
  <polyline points="${pts}" fill="none" stroke="#fe2c55" stroke-width="2"
   vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
  <circle cx="${last[0]}" cy="${last[1]}" r="2.6" fill="#fe2c55"/></svg>`}
function anDaily(rows,days,offsetDays){
 const out=new Array(days).fill(0);
 const today=new Date();today.setHours(0,0,0,0);
 const start=today.getTime()-(days-1+ (offsetDays||0))*864e5;
 (rows||[]).forEach(r=>{
  const t=new Date(r.created_at).getTime();
  const idx=Math.floor((t-start)/864e5);
  if(idx>=0&&idx<days)out[idx]++});
 return out}
async function renderAnalytics(box){
 let period=7,tabA='overview',data=null;
 box.innerHTML='<div class="card">Loading analytics…</div>';
 try{
  const since=new Date(Date.now()-130*864e5).toISOString();
  const qErr={};
  const q=(t,cols,fn)=>{let b=sb.from(t).select(cols);if(fn)b=fn(b);
   return b.then(r=>{if(r.error)qErr[t]=r.error.message||'error';
    return r.error?[]:(r.data||[])},()=>{qErr[t]='network';return[]})};
  const[vids,st]=await Promise.all([
   sb.from('videos').select('*').eq('user_id',me.id)
    .order('created_at',{ascending:false}).limit(100)
    .then(r=>r.data||[],()=>[]),
   monetizeStats()]);
  const ids=vids.map(v=>v.id);
  const inIds=b=>ids.length?b.in('video_id',ids):b.eq('video_id','00000000-0000-0000-0000-000000000000');
  const[likes,coms,shares,follows,viewEv,profEv,watchEv]=await Promise.all([
   q('video_likes','video_id,created_at',b=>inIds(b).gte('created_at',since).limit(5000)),
   q('video_comments','video_id,created_at',b=>inIds(b).gte('created_at',since).limit(5000)),
   q('video_shares','video_id,created_at',b=>inIds(b).gte('created_at',since).limit(5000)),
   q('follows','follower_id,created_at',b=>b.eq('following_id',me.id)
     .order('created_at',{ascending:false}).limit(5000)),
   q('video_view_events','video_id,created_at',b=>inIds(b).gte('created_at',since).limit(10000)),
   q('profile_views','created_at',b=>b.eq('profile_id',me.id).gte('created_at',since).limit(10000)),
   q('video_watch_events','video_id,seconds,created_at',b=>inIds(b).gte('created_at',since).limit(10000))]);
  data={vids,st,likes,coms,shares,follows,viewEv,profEv,watchEv,qErr,
   tracking:!qErr.video_view_events&&!qErr.profile_views};
 }catch(e){
  box.innerHTML='<div class="card">Analytics could not load. Check your internet and open again.</div>';
  return}
 const countBy=(rows)=>{const m={};rows.forEach(r=>m[r.video_id]=(m[r.video_id]||0)+1);return m};
 const likeN=countBy(data.likes),comN=countBy(data.coms),shareN=countBy(data.shares);
 const watchBy={};data.watchEv.forEach(r=>{
  const w=watchBy[r.video_id]||(watchBy[r.video_id]={s:0,n:0});
  w.s+=+r.seconds||0;w.n++});
 const totalViews=data.vids.reduce((s,v)=>s+(+v.views||0),0);
 const metric=(label,rows,totalOverride,note)=>{
  const cur=anDaily(rows,period,0),prev=anDaily(rows,period,period);
  const curN=totalOverride!=null?totalOverride:cur.reduce((a,b)=>a+b,0);
  const prevN=prev.reduce((a,b)=>a+b,0);
  const curPeriod=cur.reduce((a,b)=>a+b,0);
  const d=curPeriod-prevN;
  const diff=totalOverride!=null
   ?(note||'')
   :(d>0?'▲ +'+fmtN(d):d<0?'▼ '+fmtN(d):'— 0')+' vs previous '+period+' days';
  return `<div class="ancard"><div class="anlabel">${label}</div>
   <div class="annum">${fmtN(curN)}</div>
   <div class="andiff ${totalOverride!=null?'':d>0?'up':d<0?'down':''}">${diff}</div>
   ${anSpark(cur)}</div>`};
 const paint=()=>{
  const tabs=[['overview','Overview'],['videos','Videos'],['followers','Followers']];
  let body='';
  if(tabA==='overview'){
   body=`<div class="angrid">
    ${metric('Video views',data.viewEv,totalViews,
      data.tracking?'Total views · daily graph below':'Total views · daily counting not started yet')}
    ${metric('Profile views',data.profEv)}
    ${metric('Likes',data.likes)}
    ${metric('Comments',data.coms)}
    ${metric('Shares',data.shares)}
    ${metric('New followers',data.follows)}
   </div>
   <p class="annote">${data.tracking
     ?'Video views shows your total. Daily video views, profile views and watch time are counting now, so their graphs fill in day by day. Likes, comments, shares and followers use their real dates.'
     :'Video views shows your total. Daily video views, profile views and watch time are not counting yet — one server step is still pending, so those graphs stay at 0 until it is done. Likes, comments, shares and followers use their real dates.'}</p>`;
  }else if(tabA==='videos'){
   const sorted=[...data.vids].sort((a,b)=>(+b.views||0)-(+a.views||0));
   const cut=Date.now()-period*864e5;
   const inP=rows=>countBy(rows.filter(r=>new Date(r.created_at).getTime()>=cut));
   const likeP=inP(data.likes),comP=inP(data.coms),shareP=inP(data.shares);
   body=(sorted.length?sorted.map(v=>{
    const w=watchBy[v.id];
    const avg=w&&w.n?(w.s/w.n).toFixed(1)+'s avg watch':'';
    return `<div class="anvid">
     <video muted playsinline preload="metadata" src="${esc(v.video_url)}#t=0.1"></video>
     <div class="grow"><div class="anvidcap">${esc((capOf(v)||'Video').slice(0,70))}</div>
      <div class="anvidmeta">${listTime(v.created_at)}${avg?' · '+avg:''}</div>
      <div class="anvidnums">
       <span>▶ ${fmtN(+v.views||0)}</span><span>❤️ ${fmtN(likeP[v.id]||0)}</span>
       <span>💬 ${fmtN(comP[v.id]||0)}</span><span>↗ ${fmtN(shareP[v.id]||0)}</span>
      </div></div></div>`}).join('')
    :'<div class="empty">No videos posted yet</div>')
    +'<p class="annote">Views are all-time. Likes, comments and shares follow the days choice above.</p>';
  }else{
   const cur=anDaily(data.follows,period,0),prev=anDaily(data.follows,period,period);
   const curN=cur.reduce((a,b)=>a+b,0),d=curN-prev.reduce((a,b)=>a+b,0);
   const recent=data.follows.slice(0,30);
   body=`<div class="angrid">
     <div class="ancard"><div class="anlabel">Total followers</div>
      <div class="annum">${fmtN(data.st.followers)}</div>
      <div class="andiff">All time</div>${anSpark(cur.map((_,i)=>cur.slice(0,i+1).reduce((a,b)=>a+b,0)))}</div>
     <div class="ancard"><div class="anlabel">New followers</div>
      <div class="annum">${fmtN(curN)}</div>
      <div class="andiff ${d>0?'up':d<0?'down':''}">${d>0?'▲ +'+fmtN(d):d<0?'▼ '+fmtN(d):'— 0'} vs previous ${period} days</div>
      ${anSpark(cur)}</div>
    </div>
    <div class="secttl" style="padding:14px 2px 4px">Recent followers</div>
    ${recent.length?recent.map(f=>{const p=profiles[f.follower_id];
      return `<div class="row" style="margin:0 0 8px;width:100%">${av(p)}
       <div class="grow"><div class="name">${esc(p?.name||'User')}</div>
       <div class="preview">@${esc(p?.username||'')} · ${listTime(f.created_at)}</div></div></div>`}).join('')
     :'<div class="empty">No followers yet</div>'}`;
  }
  box.innerHTML=`
   <div class="antabs">${tabs.map(([k,l])=>
    `<button data-antab="${k}" class="${tabA===k?'on':''}">${l}</button>`).join('')}</div>
   <div class="anperiods">${[7,28,60].map(d=>
    `<button data-anperiod="${d}" class="${period===d?'on':''}">Last ${d} days</button>`).join('')}</div>
   ${body}`;
  box.querySelectorAll('[data-antab]').forEach(b=>b.onclick=()=>{tabA=b.dataset.antab;paint()});
  box.querySelectorAll('[data-anperiod]').forEach(b=>b.onclick=()=>{period=+b.dataset.anperiod;paint()});
  if(typeof applyLang==='function')applyLang(box);
 };
 paint();
}
/* v110 tracking: profile view + video view event + watch seconds.
   Table na ho (SQL na laga ho) to khamoshi se ruk jata hai. */
let anTrackOk=true;
function anTrack(table,row){
 if(!anTrackOk||!me)return;
 try{sb.from(table).insert(row).then(({error})=>{
  if(error&&/relation|does not exist|schema cache/i.test(error.message||''))anTrackOk=false;
 },()=>{})}catch(e){}}

function renderSettings(){
 const items=[['account','key','Account','Email, password, delete account','ti-blue2'],
  ['privacy','lock','Privacy','Last seen, photo, blocked contacts','ti-green2'],
  ['notif','bell','Notifications','Message, group aur room alerts','ti-orange'],
  ['chats','chatset','Chats','Theme, wallpaper, font size','ti-purple2'],
  ['storage','storage','Storage and data','Cache aur data ka istemal','ti-teal2'],
  ['help','help','Help','FAQ, support aur app info','ti-blue']];
 shell(`<div class="prof-banner">${scenicArt('city')}<div class="prof-shade"></div>
  <span class="crown"></span>
  <button class="prof-photo" id="profPhoto" aria-label="Mera profile kholo">${av(me,'profav')}</button>
  <div class="prof-info"><div class="prof-name">${esc(me.name)}${iAmAdmin()?'  Owner':''}</div>
   <div class="prof-user">@${esc(me.username)}</div>
   <div class="prof-city"> ${esc(me.city)}</div>
   ${me.about?`<div class="prof-bio">${richText(me.about)}</div>`:''}</div>
  <button class="editprof" id="profHead">${ic('compose',16)} Edit Profile</button></div>
 <div class="setcards">
 <div class="secttl" style="padding:14px 16px 4px">Chat settings</div>
 ${items.map(([k,i,t,d,c])=>`<button class="setcard" data-set="${k}"><span class="tile ${c}">${ic(i,25)}</span>
  <span class="grow"><span class="t">${t}</span><span class="d">${d}</span></span><span class="chev">›</span></button>`).join('')}
 <button class="setcard" id="langRow"><span class="tile ti-teal2">${ic('sliders',25)}</span>
  <span class="grow"><span class="t">Language</span><span class="d" id="langCur">${langName()}</span></span><span class="chev">›</span></button>
 ${installRowHtml()}
 ${iAmAdmin()?`<button class="setcard" id="reportsRow"><span class="tile ti-red2">${ic('block',25)}</span>
  <span class="grow"><span class="t">Reports</span><span class="d">Logon ki bheji hui reports</span></span><span class="chev">›</span></button>`:''}
 <div class="secttl" style="padding:14px 16px 4px">Discover</div>
 <button class="setcard" id="todayRow"><span class="tile ti-orange"><span style="font-size:22px">✨</span></span>
  <span class="grow"><span class="t">Today on GupShup</span><span class="d">Daily question, poll, quiz, trending</span></span><span class="chev">›</span></button>
 <button class="setcard" id="trendRow"><span class="tile ti-red2"><span style="font-size:22px">🔥</span></span>
  <span class="grow"><span class="t">Trending Pakistan</span><span class="d">Top videos and creators by city</span></span><span class="chev">›</span></button>
 <button class="setcard" id="refRow"><span class="tile ti-green2"><span style="font-size:22px">🎁</span></span>
  <span class="grow"><span class="t">Invite friends</span><span class="d">Your link, your badge</span></span><span class="chev">›</span></button>
 ${iAmAdmin()?`<button class="setcard" id="adminRow"><span class="tile ti-purple2"><span style="font-size:22px">👑</span></span>
  <span class="grow"><span class="t">Owner dashboard</span><span class="d">Users, videos, reports, cities</span></span><span class="chev">›</span></button>`:''}
 <div class="secttl" style="padding:14px 16px 4px">Creator tools</div>
 <button class="setcard" id="creatorRow"><span class="tile ti-orange">${ic('video',25)}</span>
  <span class="grow"><span class="t">Creator Studio</span><span class="d">Views, followers, likes, rewards</span></span><span class="chev">›</span></button>
 <button class="setcard" id="draftsRow"><span class="tile ti-purple2">${ic('video',25)}</span>
  <span class="grow"><span class="t">Video drafts</span><span class="d">Your saved draft videos</span></span><span class="chev">›</span></button>
 <button class="moncard" id="monetize">${monetizeHtml(monCachedStats())}</button>
 ${(()=>{const pr=settings().privacy,ch=settings().chats;
  const row=(id,icon,t,val)=>`<button class="ttrow" data-tt="${id}"><span class="ttic">${ic(icon,22)}</span>
   <span class="grow">${t}</span>${val?`<span class="ttval">${val}</span>`:''}<span class="chev">›</span></button>`;
  const grp=(t,rows)=>`<div class="ttsect">${t}</div><div class="ttcard">${rows.join('')}</div>`;
  return grp('Visibility',[
    row('private','lock','Private account',pr.privateAccount?'On':'Off'),
    row('closefriends','star','Close Friends',String((pr.closeFriends||[]).length)),
    row('blocked','block','Blocked accounts',String(blocks.length)),
    row('discoverable','search','Suggest my account',pr.discoverable===false?'Off':'On')])
  +grp('Interactions',[
    row('comments','chat','Comments',PRIVLBL2[pr.comments||'sab']),
    row('mentions','search','Mentions',PRIVLBL2[pr.mentions||'sab']),
    row('dm','send','Direct messages',PRIVLBL2[pr.requests||'sab']),
    row('downloads','download','Downloads',pr.downloads===false?'Off':'On'),
    row('following','rooms','Following list',pr.hideFollowing?'Only you':'Everyone'),
    row('liked','heart','Liked videos',pr.likedVideos==='sab'?'Everyone':'Only you'),
    row('viewers','eye','Viewers',pr.viewers===false?'Off':'On'),
    row('commentfilter','chat','Filter offensive comments',pr.commentFilter?'On':'Off')])
  +grp('Content & Display',[
    row('playback','playfill','Playback',ch.dataSaver?'Data Saver':ch.playbackAuto===false?'Manual':'Autoplay'),
    row('display','eye','Display',({dark:'Dark',green:'Green',blue:'Blue',light:'Light'})[ch.theme]||'Dark'),
    row('language','sliders','Language',langName()),
    row('accessibility','user','Accessibility',({small:'Small text',normal:'Normal text',large:'Large text'})[ch.fontSize]||'Normal text'),
    row('wallpaper','gallery','Wallpaper',''),
    row('restricted','lock','Restricted mode',pr.restricted?'On':'Off'),
    row('notinterested','eye','Hidden videos',String(lsGet('notInterested',[]).length)),
    row('uploadhq','video','Upload quality',ch.uploadHQ===false?'Standard':'High'),
    row('screentime','eye','Daily screen time',ch.screenLimit?ch.screenLimit+' min':'Off'),
    row('reducemotion','sliders','Reduce motion',ch.reduceMotion?'On':'Off')])
  +grp('Cache & Cellular',[
    row('offline','download','Offline videos',String(lsGet('offline',[]).length)),
    row('freeup','trash','Free up space',''),
    row('datasaver','volume','Data Saver',ch.dataSaver?'On':'Off')])
  +grp('Support & About',[
    row('helpcenter','help','Help Center',''),
    row('privacycenter','lock','Privacy Center',''),
    row('terms','copy','Terms and Policies','')])
  +grp('Your chats',[
    row('starred','star','Starred messages',String(starredList().length)),
    row('invite','send','Invite a friend','')])
  +grp('Login',[row('linked','key','Linked devices',''),
    row('applock','lock','App lock',appLockOn()?'On':'Off')]);
 })()}
 <button class="setcard" id="logout"><span class="tile ti-red2">${ic('back',25)}</span>
  <span class="grow"><span class="t" style="color:#ff8fa0">Logout</span><span class="d">Dobara login karna hoga</span></span><span class="chev">›</span></button>
 </div>
 <p class="small muted" style="text-align:center;padding:16px"> GupShup · @${esc(me.username)} · Version ${APP_V}</p>`,
 '',{gear:true});
 $('#profHead').onclick=()=>settingsPage('profile');
 const cr=$('#creatorRow');if(cr)cr.onclick=()=>settingsPage('creator');
 const tdr=$('#todayRow');if(tdr)tdr.onclick=()=>settingsPage('today');
 const trr=$('#trendRow');if(trr)trr.onclick=()=>settingsPage('trending');
 const rfr=$('#refRow');if(rfr)rfr.onclick=()=>settingsPage('referral');
 const adr=$('#adminRow');if(adr)adr.onclick=()=>settingsPage('admin');
 const dr=$('#draftsRow');if(dr)dr.onclick=()=>showDrafts();
 const rr=$('#reportsRow');if(rr)rr.onclick=()=>showReports();
 /* v81: DP/profile par click = apna POORA profile (videos, views,
    followers/following/likes). Gallery yahan NAHI khulegi —
    picture badalna sirf Edit Profile se hoga. */
 $('#profPhoto').onclick=()=>openCreatorProfile(me.id);
 monetizeStats().then(st=>{const mc=$('#monetize');if(mc)mc.innerHTML=monetizeHtml(st)});
 $('#monetize').onclick=async()=>{const st=await monetizeStats();
  const unlocked=st.followers>=MON_FOLLOWERS&&st.likes>=MON_LIKES;
  sheet(`<h3> Kamai (Monetize)</h3>
   <div class="moncard in">${monetizeHtml(st)}</div>
   <p class="small muted" style="line-height:1.7;margin-top:14px">
   ${unlocked?' Tumne dono shartein poori kar li hain. Gift aur Live wali kamai abhi on nahi hai — payout on honay par yahin khabar milegi, us se pehle paisay nahi milenge.'
    :'Channel monetize karne ke liye dono shartein poori karo:<br>• <b>10,000 followers</b><br>• <b>10,00,000 (10 lakh) likes</b><br><br>Roz achi videos lagao, doston ko follow karne ko kaho. Shartein poori honay par payout ka system on kiya jayega — abhi Gift/Live kamai on nahi hai.'}</p>
   <button class="btn" id="monGo" style="margin-top:14px"> Videos Lagao</button>`,()=>{
   $('#monGo').onclick=()=>{closeSheet();tab='videos';view=null;renderVideos()}})};
 const ir=$('#installRow');if(ir)ir.onclick=promptInstall;
 const lr=$('#langRow');if(lr)lr.onclick=()=>{
  sheet(`<h3>Language</h3><div style="max-height:55vh;overflow:auto">
  ${LANGS.map(([code,name])=>`<button class="setrow" data-lang="${code}"><span class="grow"><div class="t">${name}</div></span>${LANG===code?'<span class="chev">✓</span>':''}</button>`).join('')}
  </div><button class="btn ghost" id="langClose" style="margin-top:10px">Band Karo</button>`,()=>{
   $('#langClose').onclick=closeSheet;
   document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{
    LANG=b.dataset.lang;
    try{localStorage.setItem('gupshup_lang',LANG)}catch(e){}
    try{swKvSet('lang',LANG)}catch(e){}
    setDocLang();closeSheet();
    if(me)render();else if(typeof welcome==='function')welcome();
    applyLang(document.body);
   })})};
 document.querySelectorAll('[data-tt]').forEach(b=>b.onclick=()=>{
  const k=b.dataset.tt,pr=settings().privacy,ch=settings().chats;
  const onoff=(title,cur,fn)=>choiceSheet(title,[['on','On'],['off','Off']],cur?'on':'off',v=>fn(v==='on'));
  const priv=(title,cur,fn)=>choiceSheet(title,[['sab','Everyone'],['dost','Friends'],['koi','Only me']],cur,fn);
  if(k==='private')return onoff('Private account',!!pr.privateAccount,v=>setPriv('privateAccount',v));
  if(k==='closefriends')return closeFriendsView();
  if(k==='blocked')return settingsPage('block');
  if(k==='comments')return priv('Who can comment',pr.comments||'sab',v=>setPriv('comments',v));
  if(k==='mentions')return priv('Who can mention you',pr.mentions||'sab',v=>setPriv('mentions',v));
  if(k==='dm')return priv('Direct messages',pr.requests||'sab',v=>setPriv('requests',v));
  if(k==='downloads')return onoff('Downloads',pr.downloads!==false,v=>setPriv('downloads',v));
  if(k==='following')return choiceSheet('Following list',[['sab','Everyone'],['koi','Only you']],
    pr.hideFollowing?'koi':'sab',v=>setPriv('hideFollowing',v==='koi'));
  if(k==='liked')return choiceSheet('Liked videos',[['sab','Everyone'],['koi','Only you']],
    pr.likedVideos==='sab'?'sab':'koi',v=>setPriv('likedVideos',v));
  if(k==='viewers')return onoff('Viewers',pr.viewers!==false,v=>setPriv('viewers',v));
  if(k==='playback')return sheet(`<h3>Playback</h3>
    <button class="setrow" id="pbAuto"><span class="grow"><div class="t">Autoplay videos</div>
    <div class="d">Feed scroll karte hi video khud chale</div></span>
    <span class="switch ${ch.playbackAuto!==false?'on':''}"></span></button>
    <button class="setrow" id="pbMute"><span class="grow"><div class="t">Start muted</div>
    <div class="d">Video bina awaaz shuru ho</div></span>
    <span class="switch ${ch.playbackMute?'on':''}"></span></button>`,()=>{
    $('#pbAuto').onclick=()=>{closeSheet();setChatPref('playbackAuto',ch.playbackAuto===false)};
    $('#pbMute').onclick=()=>{closeSheet();setChatPref('playbackMute',!ch.playbackMute)}});
  if(k==='display')return choiceSheet('Display',
    [['dark','Dark'],['light','Light'],['green','Green'],['blue','Blue']],
    ch.theme||'dark',v=>setChatPref('theme',v));
  if(k==='language')return $('#langRow')?.click();
  if(k==='accessibility')return choiceSheet('Text size',
    [['small','Small'],['normal','Normal'],['large','Large']],
    ch.fontSize||'normal',v=>setChatPref('fontSize',v));
  if(k==='wallpaper')return sheet(`<h3>Wallpaper</h3>
    <button class="setrow" id="wpH"><span class="grow"><div class="t">Home wallpaper</div></span><span class="chev">›</span></button>
    <button class="setrow" id="wpC"><span class="grow"><div class="t">Chat wallpaper</div></span><span class="chev">›</span></button>`,()=>{
    $('#wpH').onclick=()=>wallpaperSheet('home');
    $('#wpC').onclick=()=>wallpaperSheet('chat')});
  if(k==='offline')return offlineVideosView();
  if(k==='freeup')return settingsPage('storage');
  if(k==='datasaver')return onoff('Data Saver',!!ch.dataSaver,v=>setChatPref('dataSaver',v));
  if(k==='helpcenter')return settingsPage('help');
  if(k==='privacycenter')return window.open('privacy.html','_blank');
  if(k==='terms')return window.open('terms.html','_blank');
  if(k==='discoverable')return onoff('Suggest my account',pr.discoverable!==false,v=>setPriv('discoverable',v));
  if(k==='commentfilter')return onoff('Filter offensive comments',!!pr.commentFilter,v=>setPriv('commentFilter',v));
  if(k==='restricted')return onoff('Restricted mode',!!pr.restricted,v=>setPriv('restricted',v));
  if(k==='notinterested'){const n=lsGet('notInterested',[]).length;
   return sheet(`<h3>Hidden videos</h3><p class="small muted" style="line-height:1.6">${n?n+' video(s) are hidden from your feed because you tapped Not interested.':'No videos are hidden. Long-press a video and tap Not interested to hide it.'}</p>
   ${n?'<button class="btn" id="niClear" style="margin-top:14px">Show hidden videos again</button>':''}`,()=>{
    const b=$('#niClear');if(b)b.onclick=()=>{lsSet('notInterested',[]);lsSet('niCreators',[]);lsSet('niTags',[]);closeSheet();toast('Hidden videos will show again');renderSettings()}})}
  if(k==='uploadhq')return choiceSheet('Upload quality',[['high','High quality'],['standard','Standard (smaller file)']],
   ch.uploadHQ===false?'standard':'high',v=>setChatPref('uploadHQ',v==='high'));
  if(k==='screentime')return choiceSheet('Daily screen time',
   [['0','Off'],['30','30 minutes'],['60','1 hour'],['120','2 hours'],['180','3 hours']],
   String(ch.screenLimit||0),v=>setChatPref('screenLimit',+v));
  if(k==='reducemotion')return onoff('Reduce motion',!!ch.reduceMotion,v=>setChatPref('reduceMotion',v));
  if(k==='starred')return starredView();
  if(k==='invite'){const url=location.origin+location.pathname;
   if(navigator.share)return navigator.share({title:'GupShup',text:'Chat with me on GupShup',url}).catch(()=>{});
   return navigator.clipboard?.writeText(url).then(()=>toast('Invite link copied')).catch(()=>toast(url))}
  if(k==='applock')return appLockSheet();
  if(k==='linked')return linkedDevicesView();
 });
 document.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>settingsPage(b.dataset.set));
 $('#logout').onclick=()=>{sheet(`<h3>Logout karo?</h3>
  <p class="small muted" style="line-height:1.6">Logout karne ke baad dobara login karna hoga.<br>Chats aur dost kahin nahi jayenge.</p>
  <button class="btn danger" id="loYes" style="margin-top:14px">Haan, Logout Karo</button>
  <button class="btn ghost" id="loNo" style="margin-top:10px">Nahi, Rehne Do</button>`,()=>{
   $('#loNo').onclick=closeSheet;
   $('#loYes').onclick=async()=>{closeSheet();await sb.auth.signOut();
    try{['gupshup_cache','gupshup_feed_cache','gupshup_mon','gupshup_msgs_cache']
     .forEach(k=>localStorage.removeItem(k))}catch(e){}
    me=null;user=null;view=null;routedUserId=null;tab='chats';welcome()}})};
}
/* notification sound (WebAudio, koi file nahi) */
let _audioCtx=null,_toneNodes=[];
/* v71: phone jaisi tone list — saari awaazein hamari apni, WebAudio se
   banti hain, koi file/copy nahi. Har note: [sur, waqt, lambai, zor,
   qisam, aakhri sur (slide ke liye)] */
const TONES=[
 {id:'tez',label:'Tez (Default)',emoji:'',desc:'Sab se tez aur zor ki awaaz — door rakha phone bhi sunai de',
  notes:[[1568,0,.30,.95],[2093,.13,.30,.95],[2637,.26,.42,.95],[2093,.52,.30,.9],[2637,.65,.55,.95]]},
 {id:'gupshup',label:'Gentle',emoji:'',desc:'Naram, meethi, saaf — GupShup ki pehchan',
  notes:[[659.25,0,.8,.5],[987.77,.16,.8,.5],[1318.51,.32,.9,.5]]},
 {id:'pop',label:'Pop',emoji:'',desc:'Chhota sa pop',
  notes:[[520,0,.18,.30,'sine',980],[760,.16,.22,.30,'sine',1320]]},
 {id:'ghanti',label:'Ghanti',emoji:'',desc:'Ghanti jaisi goonj',
  notes:[[1568,0,.7,.6],[2093,.14,.7,.5],[2637,.28,.8,.45]]},
 {id:'seeti',label:'Seeti',emoji:'',desc:'Upar jaati seeti',
  notes:[[1500,0,.30,.26,'sine',2600],[1900,.28,.38,.28,'sine',3400]]},
 {id:'chime',label:'Chime',emoji:'',desc:'Chamakti hui halki dhun',
  notes:[[1318,0,.5,.55],[1760,.13,.5,.55],[2217,.26,.65,.55]]},
 {id:'bell',label:'Bell',emoji:'',desc:'Saaf bell, do sur',
  notes:[[1568,0,.6,.65],[2093,.22,.75,.65]]},
 {id:'bubble',label:'Bubble',emoji:'',desc:'Paani ke bulbule jaisi',
  notes:[[700,0,.20,.28,'sine',1400],[900,.18,.20,.28,'sine',1800],[1100,.36,.28,.28,'sine',2200]]},
 {id:'piano',label:'Piano',emoji:'',desc:'Piano ke teen sur',
  notes:[[523.25,0,.6,.26,'triangle'],[659.25,.18,.6,.26,'triangle'],[783.99,.36,.85,.26,'triangle']]},
 {id:'marimba',label:'Marimba',emoji:'',desc:'Lakdi jaisi meethi thap',
  notes:[[880,0,.35,.30,'triangle'],[1108,.15,.35,.30,'triangle'],[1318,.30,.5,.30,'triangle']]},
 {id:'digital',label:'Digital',emoji:'',desc:'Game jaisi digital beep',
  notes:[[1046,0,.14,.42,'square'],[1568,.15,.14,.42,'square'],[2093,.30,.24,.42,'square']]},
 {id:'soft',label:'Soft',emoji:'',desc:'Bohat halki, raat ke liye',
  notes:[[587,0,.8,.35],[880,.25,.9,.35]]},
 {id:'none',label:'Koi awaaz nahi',emoji:'',desc:'Sirf notification, awaaz band',notes:[]},
];
function toneOf(id){return TONES.find(t=>t.id===id)||TONES[0]}
const VIB_PATTERNS=[
 {id:'gupshup',label:'GupShup',emoji:'',desc:'Do chhoti, ek lambi',pat:[250,100,250,100,400]},
 {id:'tez',label:'Tez (Default)',emoji:'',desc:'Sab se zor ki vibration — side rakha phone bhi hil jaye',pat:[450,120,450,120,700]},
 {id:'double',label:'Double',emoji:'',desc:'Do barabar jhatke',pat:[120,80,120]},
 {id:'halka',label:'Halka',emoji:'',desc:'Ek halka sa jhatka',pat:[80]},
 {id:'lamba',label:'Lamba',emoji:'',desc:'Ek lambi vibration',pat:[500]},
 {id:'dil',label:'Dil ki dharkan',emoji:'',desc:'Dharkan jaisa andaaz',pat:[80,60,80,220,80,60,80]},
 {id:'none',label:'Vibration nahi',emoji:'',desc:'Phone vibrate nahi karega',pat:[]},
];
function vibPattern(id){const v=VIB_PATTERNS.find(x=>x.id===id);return v?v.pat:NOTIF_VIBRATE}
function notifVibrate(){try{return vibPattern(settings().notifications.vibPattern)}catch(e){return NOTIF_VIBRATE}}
function stopTone(){_toneNodes.forEach(n=>{try{n.stop()}catch(e){}try{n.disconnect()}catch(e){}});_toneNodes=[]}
function playTone(tone,repeat){
 const t=toneOf(tone==='default'?'gupshup':tone);
 stopTone();
 if(!t.notes.length)return;
 try{
  _audioCtx=_audioCtx||new (window.AudioContext||window.webkitAudioContext)();
  const ctx=_audioCtx;if(ctx.state==='suspended')ctx.resume();
  if(!ctx._loud){const comp=ctx.createDynamicsCompressor();
   comp.threshold.value=-18;comp.knee.value=12;comp.ratio.value=12;
   comp.attack.value=0.002;comp.release.value=0.18;
   const mg=ctx.createGain();mg.gain.value=1.7;
   comp.connect(mg).connect(ctx.destination);ctx._loud=comp;}
  const dest=ctx._loud;
  t.notes.forEach(([f,at,dur,vol,type,endF])=>{
   const tm=ctx.currentTime+at;
   const o=ctx.createOscillator(),g=ctx.createGain();
   o.type=type||'sine';o.frequency.setValueAtTime(f,tm);
   if(endF)o.frequency.exponentialRampToValueAtTime(endF,tm+dur*.8);
   g.gain.setValueAtTime(0.0001,tm);
   g.gain.exponentialRampToValueAtTime(vol,tm+0.02);
   g.gain.exponentialRampToValueAtTime(0.0001,tm+dur);
   o.connect(g).connect(dest);o.start(tm);o.stop(tm+dur+.05);
   _toneNodes.push(o);
   if(!endF&&(!type||type==='sine')){ /* halki goonj, meethi awaaz */
    const o2=ctx.createOscillator(),g2=ctx.createGain();
    o2.type='sine';o2.frequency.value=f*2;
    g2.gain.setValueAtTime(0.0001,tm);
    g2.gain.exponentialRampToValueAtTime(vol*.14,tm+0.03);
    g2.gain.exponentialRampToValueAtTime(0.0001,tm+dur*.6);
    o2.connect(g2).connect(dest);o2.start(tm);o2.stop(tm+dur*.65);
    _toneNodes.push(o2);
   }
  });
  if(repeat){const total=Math.max(...t.notes.map(n=>n[1]+n[2]));
   setTimeout(()=>playTone(tone),Math.min(1600,(total+.25)*1000));}
 }catch(e){}
}
/* v71: phone ki tarah poori list — tap karo, awaaz suno, wohi select */
function tonePickerSheet(){
 const cur=toneOf(settings().notifications.tone==='default'?'gupshup':settings().notifications.tone).id;
 sheet(`<h3> Notification tone</h3>
  <p class="small muted" style="line-height:1.6;margin:2px 0 10px">Jis awaaz par tap karo ge woh bajegi aur wohi select ho jayegi. Jo pasand aaye wohi rakho.</p>
  ${TONES.map(t=>`<button class="setrow tonerow ${t.id===cur?'sel':''}" data-tone="${t.id}">
   <span class="toneic">${t.emoji}</span>
   <span class="grow"><div class="t">${t.label}</div><div class="d">${t.desc}</div></span>
   <span class="radio ${t.id===cur?'on':''}"></span></button>`).join('')}
  <p class="small muted" style="line-height:1.6;margin-top:12px">Note: app khuli ya background mein ho to yehi awaaz bajegi. App poori band ho to awaaz phone khud deta hai, woh phone ki notification setting se badalti hai — vibration ka andaaz phir bhi tumhara chuna hua hoga.</p>`,()=>{
  document.querySelectorAll('[data-tone]').forEach(b=>b.onclick=async()=>{
   playTone(b.dataset.tone);
   document.querySelectorAll('[data-tone]').forEach(x=>{
    x.classList.toggle('sel',x===b);
    x.querySelector('.radio').classList.toggle('on',x===b);});
   const c=settings();c.notifications.tone=b.dataset.tone;await saveSettings(c);
   const lbl=$('#toneCur');if(lbl)lbl.textContent=toneOf(b.dataset.tone).emoji+' '+toneOf(b.dataset.tone).label;
  });
 });
}
function vibPickerSheet(){
 const cur=settings().notifications.vibPattern||'tez';
 sheet(`<h3> Vibration ka andaaz</h3>
  <p class="small muted" style="line-height:1.6;margin:2px 0 10px">Tap karo, phone vibrate karke dikhayega aur wohi select ho jayega.</p>
  ${VIB_PATTERNS.map(v=>`<button class="setrow tonerow ${v.id===cur?'sel':''}" data-vib="${v.id}">
   <span class="toneic">${v.emoji}</span>
   <span class="grow"><div class="t">${v.label}</div><div class="d">${v.desc}</div></span>
   <span class="radio ${v.id===cur?'on':''}"></span></button>`).join('')}`,()=>{
  document.querySelectorAll('[data-vib]').forEach(b=>b.onclick=async()=>{
   const pat=vibPattern(b.dataset.vib);
   if(navigator.vibrate)navigator.vibrate(pat.length?pat:0);
   document.querySelectorAll('[data-vib]').forEach(x=>{
    x.classList.toggle('sel',x===b);
    x.querySelector('.radio').classList.toggle('on',x===b);});
   const c=settings();c.notifications.vibPattern=b.dataset.vib;await saveSettings(c);
   const lbl=$('#vibCur');if(lbl)lbl.textContent=(VIB_PATTERNS.find(x=>x.id===b.dataset.vib)||VIB_PATTERNS[0]).emoji+' '+(VIB_PATTERNS.find(x=>x.id===b.dataset.vib)||VIB_PATTERNS[0]).label;
  });
 });
}
/* v78: room @mention badge (Rooms tab par number, room khulte hi saaf) */
function mentionBadges(){try{return JSON.parse(localStorage.getItem('gupshup_mentions_'+(me?.id||''))||'{}')}catch(e){return{}}}
function mentionBadgeTotal(){return Object.values(mentionBadges()).reduce((a,b)=>a+(+b||0),0)}
function bumpMentionBadge(roomId){const b=mentionBadges();b[roomId]=(+b[roomId]||0)+1;
 try{localStorage.setItem('gupshup_mentions_'+(me?.id||''),JSON.stringify(b))}catch(e){}}
function clearMentionBadge(roomId){const b=mentionBadges();if(!b[roomId])return;delete b[roomId];
 try{localStorage.setItem('gupshup_mentions_'+(me?.id||''),JSON.stringify(b))}catch(e){}}
function notifyNew(table,row){
 if(!row||!me||row.sender===me.id)return;
 if(/^GS2(POLL|QUIZ)\|/.test(String(row.body||'')))return; /* poll/quiz vote khabar nahi hai */
 if(blocks.includes(row.sender)||blockedBy.includes(row.sender))return;
 const n=settings().notifications;
 let kind=null,title='GupShup',mentioned=false;
 if(table==='messages'){kind='messages';title=profiles[row.sender]?.name||'Naya message';
  if(isSecretKey('chat:'+row.sender))return; /* v92 chhupayi chat: koi banner/notification nahi */
  if(chatPrefs().muted.includes('chat:'+row.sender))return;
  if(view&&view.kind==='chat'&&view.id===row.conversation_id)return;}
 else if(table==='group_messages'){kind='groups';
  const g=groups.find(x=>x.id===row.group_id);title=g?g.name:'Group';
  if(isSecretKey('group:'+row.group_id))return; /* v92 chhupaya group: koi banner/notification nahi */
  if(chatPrefs().muted.includes('group:'+row.group_id))return;
  const myMem=(groupMembers[row.group_id]||[]).find(m=>m.user_id===me.id);
  if(myMem&&myMem.muted)return;
  mentioned=!!me?.username&&new RegExp('@'+me.username.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i').test(String(row.body||''));
  if(mentioned)actAdd('mention',row.sender,{text:mediaLabel(String(row.body||'')),key:'gm'+row.id});
  if(view&&view.kind==='group'&&view.id===row.group_id)return;}
 else if(table==='room_messages'){kind='rooms';
  const key=row.room_id==='pakistan'?'pakistan':row.room_id==='world'?'world':'city';
  if(settings().roomsMuted[key])return;
  if(chatPrefs().muted.includes('room:'+row.room_id))return;
  title=row.room_id==='pakistan'?'Pakistan Room':row.room_id==='world'?'World Room':(LANG==='ur'?'Sheher Room':'City Room');
  if(view&&view.kind==='room'&&view.id===row.room_id)return;
  /* v78: @mention par room notification band ho tab bhi khabar aayegi
     + Rooms tab par badge (room mute ho to nahi) */
  mentioned=!!me?.username&&new RegExp('@'+me.username.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i').test(String(row.body||''));
  if(mentioned)actAdd('mention',row.sender,{roomId:row.room_id,text:mediaLabel(String(row.body||'')),key:'rm'+row.id});}
 else return;
 /* v111: apni Mentions setting — band ho to mention par bhi khabar nahi */
 if(mentioned){const mm=settings().privacy?.mentions||'sab';
  if(mm==='koi'||(mm==='dost'&&relState(row.sender)!=='friend')
    ||settings().notifications.mentions===false)mentioned=false}
 if(mentioned&&kind==='rooms')bumpMentionBadge(row.room_id);
 if(!n[kind]&&!mentioned)return;
 if(kind==='rooms'&&mentioned&&!(groupMembers&&roomMembersList(row.room_id).some(p=>p.id===me.id)))return;
 const senderName=n.preview?(profiles[row.sender]?.name||(LANG==='ur'?'Dost':'Friend')):'GupShup';
 if(!n.preview)title='GupShup';
 const msg=n.preview?mediaLabel(String(row.body||'')).slice(0,120):(LANG==='ur'?'Naya message aaya hai':'New message');
 /* GupShup jaisa: private mein title=naam, body=message;
    group/room mein title=group, body="Naam: message" */
 const body=(mentioned?(LANG==='ur'?'Tumhein mention kiya: ':'Mentioned you: '):'')+(kind==='messages'?msg:senderName+': '+msg);
 /* v87: app screen par ho to apni tone ek dafa; peeche ho to system
    notification ki awaaz hi kaafi hai — dono saath bajne se tung-tung hota tha */
 if(!document.hidden&&!gs2QuietNow()){
  if(n.sound)playTone(n.tone);
  if(n.vibration&&navigator.vibrate)navigator.vibrate(notifVibrate());
 }
 /* v73: app screen par khuli ho to GupShup jaisa heads-up banner
    upar se slide hoga (photo+naam+message, tap=chat, swipe=band).
    System notification sirf tab jab app peeche/band ho. */
 if(!document.hidden){
  const gIcon=kind==='groups'?gav(groups.find(x=>x.id===row.group_id),'hu-av')
   :kind==='rooms'?`<div class="av hu-av">R</div>`
   :av(profiles[row.sender],'hu-av');
  const openIt=()=>{
   if(kind==='messages'){tab='chats';openChat(row.sender)}
   else if(kind==='groups'){tab='rooms';view={kind:'group',id:row.group_id,title};renderView()}
   else{tab='rooms';view={kind:'room',id:row.room_id,title};renderView()}
  };
  const muteIt=async()=>{
   const c=chatPrefs(),k=kind==='groups'?'group:'+row.group_id:'chat:'+row.sender;
   if(!c.muted.includes(k)){c.muted.push(k);saveChatPrefs(c)}
   if(kind==='groups')await sb.from('group_members').update({muted:true})
    .eq('group_id',row.group_id).eq('user_id',me.id);
   if(!view)renderChats();
  };
  headsUp(gIcon,title,body,openIt,
   kind==='messages'?[{label:'Reply',fn:openIt},
     {label:'Block',fn:()=>{if(!blocks.includes(row.sender))blockUser(row.sender)}},
     {label:'Mute',fn:muteIt}]
   :kind==='groups'?[{label:'Reply',fn:openIt},{label:'Mute',fn:muteIt}]
   :null);
  return;
 }
 /* v57: Android par new Notification() chalta hi nahi — service worker
    se dikhao. App peeche ho, tab upar system notification aayegi. */
 if('Notification'in window&&Notification.permission==='granted'
    &&'serviceWorker'in navigator){
  const tag=kind==='messages'?'chat-'+row.conversation_id
    :kind==='groups'?'group-'+row.group_id:'room-'+row.room_id;
  const dpIcon=(kind==='groups'&&/^https?:\/\//.test(groups.find(x=>x.id===row.group_id)?.icon||''))
    ?groups.find(x=>x.id===row.group_id).icon
    :(profiles[row.sender]?.photo_url&&canSee(profiles[row.sender],'photo')?profiles[row.sender].photo_url:'icons/icon-192.png');
  navigator.serviceWorker.ready.then(reg=>showNotifWithActions(reg,title,{
   body,icon:dpIcon,badge:'icons/badge-96.png',
   vibrate:n.vibration?notifVibrate():[],tag,renotify:true,
   silent:!n.sound,requireInteraction:false,timestamp:Date.now(),
   /* v70: notification par hi Reply + Mark as read (room par nahi) */
   actions:kind==='rooms'?[]:notifActions(kind),
   data:{chat:kind==='messages'?row.sender:'',group:kind==='groups'?row.group_id:'',
    conv:kind==='messages'?row.conversation_id:'',open:'',
    room:kind==='rooms'?row.room_id:'',
    url:location.origin+location.pathname+(kind==='rooms'?'?room='+encodeURIComponent(row.room_id):'')}
  })).catch(()=>{if(!document.hidden)toast(' '+title+': '+body)});
 }else if(!document.hidden){
  toast(' '+title+': '+body);
 }
}
/* ================= v116: Activity / Notifications inbox =================
   TikTok jaisi activity list: video like/comment/reply/comment-like/
   save/share/repost, follow, friend request/accept, status like,
   mention, reaction, dost ka naya status — sab ek jagah, upar banner,
   badge count, tap par seedha wohi video/comment/chat.
   Data asal tables se aata hai (realtime INSERT + app khulne par
   backfill query), is phone par list save rehti hai. Koi fake
   notification nahi, koi fake count nahi. Band-app push server
   (Supabase deploy/webhook) blocked hai — woh hissa yahan claim
   nahi hota, supabase/notifications-v116.sql mein tayyar hai. */
const ACT_SET={vlike:'videoLikes',vcomment:'comments',vreply:'comments',
 clike:'commentLikes',vsave:'saves',vshare:'shares',vrepost:'reposts',
 follow:'followers',request:'requests',accepted:'requests',
 statuslike:'likes',mention:'mentions',reaction:'reactions',
 statusnew:'statusNew'};
const ACT_TXT={vlike:'ne tumhari video like ki',
 vcomment:'ne tumhari video par comment kiya',
 vreply:'ne tumhare comment ka jawab diya',
 clike:'ne tumhara comment like kiya',
 vsave:'ne tumhari video save ki',
 vshare:'ne tumhari video share ki',
 vrepost:'ne tumhari video repost ki',
 follow:'ne tumhein follow kiya',
 request:'ne tumhein friend request bheji hai',
 accepted:'ne tumhari friend request accept kar li',
 statuslike:'ne tumhara status like kiya',
 mention:'ne tumhein mention kiya',
 reaction:'ne tumhare message par reaction diya',
 statusnew:'ne naya status lagaya'};
const ACT_TXT_EN={vlike:'liked your video',vcomment:'commented on your video',vreply:'replied to your comment',clike:'liked your comment',vsave:'saved your video',vshare:'shared your video',vrepost:'reposted your video',follow:'followed you',request:'sent you a friend request',accepted:'accepted your friend request',statuslike:'liked your status',mention:'mentioned you',reaction:'reacted to your message',statusnew:'posted a new status'};
const actTxt=k=>(typeof LANG!=='undefined'&&LANG==='ur'?ACT_TXT[k]:ACT_TXT_EN[k])||'';
const ACT_IC={vlike:'❤️',vcomment:'💬',vreply:'↩️',clike:'❤️',vsave:'🔖',
 vshare:'↗️',vrepost:'🔁',follow:'👤',request:'👋',accepted:'🎉',
 statuslike:'❤️',mention:'@',reaction:'😊',statusnew:'⭕'};
function actStore(){try{return JSON.parse(localStorage.getItem('gupshup_activity_'+(me?.id||''))||'null')||{items:[],seenAt:0}}catch(e){return{items:[],seenAt:0}}}
function actSave(s){try{localStorage.setItem('gupshup_activity_'+(me?.id||''),
 JSON.stringify({items:s.items.slice(0,200),seenAt:s.seenAt||0}))}catch(e){}}
function actUnread(){if(!me)return 0;const s=actStore();
 return s.items.filter(i=>i.at>(s.seenAt||0)).length}
function paintActBadges(){const n=actUnread();
 document.querySelectorAll('[data-actbadge]').forEach(e=>{
  e.textContent=n>99?'99+':String(n);e.style.display=n?'inline-grid':'none'});
 const vb=document.querySelector('[data-tab="videos"] .nic .badge');
 if(vb){vb.textContent=n>99?'99+':String(n);vb.style.display=n?'inline-grid':'none'}}
function actAdd(kind,from,opts={}){
 if(!me||!from||from===me.id)return false;
 if(blocks.includes(from)||blockedBy.includes(from))return false;
 const setKey=ACT_SET[kind];
 if(setKey&&settings().notifications[setKey]===false)return false;
 const at=opts.at||Date.now();
 const id=kind+':'+from+':'+(opts.videoId||'')+':'+(opts.commentId||'')+':'+
  (opts.key||'');
 const s=actStore();
 /* ek hi khabar dobara nahi (backfill + realtime dono se aa sakti hai);
    ghante baad wohi amal dobara ho to nayi khabar ban sakti hai */
 if(s.items.some(i=>i.id===id&&at-i.at<3600000))return false;
 const item={id,kind,from,videoId:opts.videoId||'',commentId:opts.commentId||'',
  roomId:opts.roomId||'',text:String(opts.text||'').slice(0,140),at};
 s.items.unshift(item);
 s.items.sort((a,b)=>b.at-a.at);
 actSave(s);paintActBadges();
 if(opts.banner&&!document.hidden){
  const n=settings().notifications;
  if(!gs2QuietNow()){
   if(n.sound)playTone(n.tone);
   if(n.vibration&&navigator.vibrate)navigator.vibrate(notifVibrate());
  }
  const nm=profiles[from]?.name||'Dost';
  headsUp(av(profiles[from],'hu-av'),nm,
   (ACT_IC[kind]||'')+' '+actTxt(kind)+(item.text?': '+item.text:''),
   ()=>actOpen(item));
 }
 if(view&&view.kind==='activity')renderActivity();
 return true;
}
async function actOpen(item){
 const s=actStore();s.seenAt=Math.max(s.seenAt||0,item.at);actSave(s);paintActBadges();
 if(item.videoId){
  tab='videos';view=null;feedMode='foryou';feedQ='';
  if(!feedLoaded)await loadFeed();
  if(!feedVideos.some(v=>v.id===item.videoId)){
   try{const{data}=await sb.from('videos').select('*').eq('id',item.videoId).maybeSingle();
    if(data&&canSeeVideo(data))feedVideos.unshift(data)}catch(e){}}
  feedLoaded=true;feedFocusId=item.videoId;renderVideos();
  if(item.kind==='vcomment'||item.kind==='vreply'||item.kind==='clike')
   setTimeout(()=>videoCommentsSheet(item.videoId),450);
  return;
 }
 if(item.kind==='request'){tab='chats';view=null;render();requestsSheet();return}
 if(item.kind==='accepted'||item.kind==='reaction'){
  tab='chats';view=null;render();openChat(item.from);return}
 if(item.kind==='statuslike'||item.kind==='statusnew'){
  tab='status';view=null;render();
  if(item.kind==='statusnew'&&profiles[item.from])openStatus(item.from);
  return}
 if(item.kind==='mention'&&item.roomId){
  tab='rooms';view={kind:'room',id:item.roomId,
   title:item.roomId==='pakistan'?'Pakistan Room':item.roomId==='world'?'World Room':'City Room'};
  renderView();return}
 if(item.kind==='follow'){tab='videos';view=null;render();openCreatorProfile(item.from);return}
 tab='videos';view=null;render();
}
let actBackfillDone=false;
async function actBackfill(){
 if(!me||actBackfillDone)return;actBackfillDone=true;
 const s0=actStore();
 const firstRun=!s0.items.length&&!s0.seenAt;
 try{
  const{data:myVids}=await sb.from('videos').select('id')
   .eq('user_id',me.id).order('created_at',{ascending:false}).limit(80);
  const myIds=(myVids||[]).map(v=>v.id);
  const jobs=[];
  const q=(p)=>jobs.push(p.then(r=>r).catch(()=>({data:[]})));
  if(myIds.length){
   q(sb.from('video_likes').select('*').in('video_id',myIds)
     .order('created_at',{ascending:false}).limit(60));
   q(sb.from('video_comments').select('*').in('video_id',myIds)
     .order('created_at',{ascending:false}).limit(60));
   q(sb.from('video_shares').select('*').in('video_id',myIds)
     .order('created_at',{ascending:false}).limit(40));
   q(sb.from('video_saves').select('*').in('video_id',myIds)
     .order('created_at',{ascending:false}).limit(40));
   q(sb.from('video_reposts').select('*').in('video_id',myIds)
     .order('created_at',{ascending:false}).limit(40));
  }else{[0,1,2,3,4].forEach(()=>jobs.push(Promise.resolve({data:[]})))}
  q(sb.from('follows').select('*').eq('following_id',me.id)
    .order('created_at',{ascending:false}).limit(40));
  q(sb.from('friendships').select('*')
    .or('addressee.eq.'+me.id+',requester.eq.'+me.id)
    .order('created_at',{ascending:false}).limit(40));
  const myStatusIds=statuses.filter(x=>x.user_id===me.id).map(x=>x.id);
  if(myStatusIds.length)
   q(sb.from('status_likes').select('*').in('status_id',myStatusIds)
     .order('created_at',{ascending:false}).limit(40));
  else jobs.push(Promise.resolve({data:[]}));
  /* mere comments par reply + comment like */
  q(sb.from('video_comments').select('id,video_id').eq('user_id',me.id)
    .order('created_at',{ascending:false}).limit(80));
  const r=await Promise.all(jobs);
  const[likes,cmts,shares,saves,reposts,follows,frs,stLikes,myCmts]=
   r.map(x=>(x&&!x.error&&x.data)||[]);
  const ts=x=>x.created_at?new Date(x.created_at).getTime():Date.now();
  likes.forEach(x=>actAdd('vlike',x.user_id,{videoId:x.video_id,at:ts(x)}));
  cmts.forEach(x=>actAdd('vcomment',x.user_id,
   {videoId:x.video_id,commentId:x.id,text:x.body,at:ts(x)}));
  shares.forEach(x=>actAdd('vshare',x.user_id,{videoId:x.video_id,at:ts(x)}));
  saves.forEach(x=>actAdd('vsave',x.user_id,{videoId:x.video_id,at:ts(x)}));
  reposts.forEach(x=>actAdd('vrepost',x.user_id,{videoId:x.video_id,at:ts(x)}));
  follows.forEach(x=>actAdd('follow',x.follower_id,{at:ts(x)}));
  frs.forEach(x=>{
   if(x.status==='pending'&&x.addressee===me.id)
    actAdd('request',x.requester,{at:ts(x),key:'req'+x.id});
   if(x.status==='accepted'&&x.requester===me.id)
    actAdd('accepted',x.addressee,{at:ts(x),key:'acc'+x.id});});
  stLikes.forEach(x=>actAdd('statuslike',x.user_id,{at:ts(x)}));
  const myCmtIds=myCmts.map(c=>c.id);
  if(myCmtIds.length){
   const[rep,clk]=await Promise.all([
    sb.from('video_comments').select('*').in('parent_id',myCmtIds)
      .order('created_at',{ascending:false}).limit(40)
      .then(x=>x).catch(()=>({data:[]})),
    sb.from('video_comment_likes').select('*').in('comment_id',myCmtIds)
      .order('created_at',{ascending:false}).limit(40)
      .then(x=>x).catch(()=>({data:[]}))]);
   ((rep&&rep.data)||[]).forEach(x=>actAdd('vreply',x.user_id,
    {videoId:x.video_id,commentId:x.id,text:x.body,at:ts(x)}));
   const vidOf={};myCmts.forEach(c=>vidOf[c.id]=c.video_id);
   ((clk&&clk.data)||[]).forEach(x=>actAdd('clike',x.user_id,
    {videoId:vidOf[x.comment_id]||'',commentId:x.comment_id,at:ts(x)}));
  }
 }catch(e){}
 if(firstRun){const s=actStore();s.seenAt=Date.now();actSave(s)}
 paintActBadges();
}
/* realtime: meri video/comment/status par jo ho, foran activity+banner */
async function actRealtime(table,row){
 if(!me||!row)return;
 const mineVid=async vid=>{
  if(!vid)return false;
  const v=feedVideos.find(x=>x.id===vid);
  if(v)return v.user_id===me.id;
  try{const{data}=await sb.from('videos').select('user_id')
    .eq('id',vid).maybeSingle();return data&&data.user_id===me.id}catch(e){return false}};
 try{
  if(table==='video_likes'&&row.user_id!==me.id&&await mineVid(row.video_id))
   actAdd('vlike',row.user_id,{videoId:row.video_id,banner:true});
  else if(table==='video_comments'&&row.user_id!==me.id){
   if(row.parent_id){
    const{data:par}=await sb.from('video_comments').select('user_id')
     .eq('id',row.parent_id).maybeSingle().catch(()=>({data:null}));
    if(par&&par.user_id===me.id){
     actAdd('vreply',row.user_id,{videoId:row.video_id,commentId:row.id,
      text:row.body,banner:true});return}}
   if(await mineVid(row.video_id))
    actAdd('vcomment',row.user_id,{videoId:row.video_id,commentId:row.id,
     text:row.body,banner:true});
   /* comment mein @mention */
   if(me.username&&new RegExp('@'+me.username.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i')
      .test(String(row.body||'')))
    actAdd('mention',row.user_id,{videoId:row.video_id,commentId:row.id,
     text:row.body,banner:true});
  }
  else if(table==='video_comment_likes'&&row.user_id!==me.id){
   const{data:c}=await sb.from('video_comments').select('user_id,video_id')
    .eq('id',row.comment_id).maybeSingle().catch(()=>({data:null}));
   if(c&&c.user_id===me.id)
    actAdd('clike',row.user_id,{videoId:c.video_id,commentId:row.comment_id,banner:true});
  }
  else if(table==='video_shares'&&row.user_id!==me.id&&await mineVid(row.video_id))
   actAdd('vshare',row.user_id,{videoId:row.video_id,banner:true});
  else if(table==='video_saves'&&row.user_id!==me.id&&await mineVid(row.video_id))
   actAdd('vsave',row.user_id,{videoId:row.video_id,banner:true});
  else if(table==='video_reposts'&&row.user_id!==me.id&&await mineVid(row.video_id))
   actAdd('vrepost',row.user_id,{videoId:row.video_id,banner:true});
  else if(table==='follows'&&row.following_id===me.id&&row.follower_id!==me.id){
   if(!myFollowers.includes(row.follower_id))myFollowers.push(row.follower_id);
   actAdd('follow',row.follower_id,{banner:true});
  }
  else if(table==='message_reactions'&&row.user_id!==me.id){
   const tbl=row.scope==='group'?'group_messages':row.scope==='room'?'room_messages':'messages';
   const{data:m}=await sb.from(tbl).select('sender').eq('id',row.message_id)
    .maybeSingle().catch(()=>({data:null}));
   if(m&&m.sender===me.id)
    actAdd('reaction',row.user_id,{text:row.emoji||'',banner:true});
  }
  else if(table==='statuses'&&row.user_id!==me.id
      &&friendIds().includes(row.user_id)){
   actAdd('statusnew',row.user_id,{banner:true,
    key:'st'+row.id});
  }
 }catch(e){}
}
/* roz ka streak — asal, is phone par gina jata hai */
function streakInfo(){
 const today=new Date();today.setHours(0,0,0,0);
 const t=today.getTime(),day=864e5;
 let s=lsGet('streak',{last:0,count:0,best:0});
 if(s.last===t)return s;
 if(s.last===t-day)s.count=(s.count||0)+1;
 else s.count=1;
 s.last=t;s.best=Math.max(s.best||0,s.count);
 lsSet('streak',s);return s;
}

/* v125 dost streak: har dost ke saath alag. Dono us din private chat mein
   message karein to din gina jata hai. Hisaab asal messages se hota hai,
   is liye dono doston ko ek jaisi streak dikhti hai. Ek din dono ki baat
   na ho to streak toot jati hai. */
let friendStreaks={};
const dayKeyOf=t=>{const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function computeFriendStreaks(rows){
 const byConv={};
 for(const cid of Object.keys(convs)){
  const other=(convs[cid]||[]).find(x=>x!==me.id);
  if(other)byConv[cid]=other;}
 const days={};
 for(const m of rows||[]){
  const other=byConv[m.conversation_id];if(!other)continue;
  const d=days[other]??(days[other]={mine:new Set(),theirs:new Set()});
  (m.sender===me.id?d.mine:d.theirs).add(dayKeyOf(m.created_at));}
 const out={},today=new Date();today.setHours(0,0,0,0);
 for(const[other,d]of Object.entries(days)){
  const both=[...d.mine].filter(k=>d.theirs.has(k));
  const bothSet=new Set(both);
  let count=0;const cur=new Date(today);
  if(!bothSet.has(dayKeyOf(cur)))cur.setDate(cur.getDate()-1);
  while(bothSet.has(dayKeyOf(cur))){count++;cur.setDate(cur.getDate()-1)}
  /* sab se lambi streak (inaam ke liye) */
  const sorted=both.map(k=>{const[a,b,c]=k.split('-').map(Number);return new Date(a,b-1,c).getTime()}).sort((a,b)=>a-b);
  let best=0,run=0,prev=0;
  for(const t of sorted){run=(t-prev===864e5)?run+1:1;prev=t;best=Math.max(best,run)}
  out[other]={count,best,
   todayMine:d.mine.has(dayKeyOf(today)),todayTheirs:d.theirs.has(dayKeyOf(today)),
   atRisk:count>0&&!bothSet.has(dayKeyOf(today))};}
 return out;
}
const streakOf=id=>friendStreaks[id]||{count:0,best:0,atRisk:false};
const bestFriendStreak=()=>Object.values(friendStreaks).reduce((a,x)=>Math.max(a,x.best||0,x.count||0),0);
const STREAK_REWARDS=[[7,'🔥🏆'],[30,'👑🔥'],[100,'💎🔥']];
function streakPill(id,showZero){
 const st=streakOf(id);
 if(!st.count)return showZero?`<span class="streakpill zero" title="Streak">🔥 0</span>`:'';
 const tier=st.count>=100?'💎':st.count>=30?'👑':'🔥';
 return `<span class="streakpill" title="Streak">${tier} ${st.count}${st.atRisk?' ⏳':''}</span>`;
}
async function streakReminders(){
 try{
  if(!me||new Date().getHours()<17)return;
  if(!('serviceWorker' in navigator)||!('Notification' in window))return;
  if(Notification.permission!=='granted'||settings().notifications.phone===false)return;
  const sent=lsGet('streakReminded',{});
  const today=dayKeyOf(Date.now());let changed=false;
  const reg=await navigator.serviceWorker.ready;
  for(const[id,st]of Object.entries(friendStreaks)){
   if(!st.atRisk||st.count<1||sent[id]===today)continue;
   const nm=profiles[id]?.name||'Dost';
   await reg.showNotification('🔥 '+st.count+' '+(LANG==='ur'?'din ki streak khatre mein hai':'day streak is at risk'),{
    body:LANG==='ur'?nm+' ke saath aaj baat karo, warna streak toot jayegi':'Chat with '+nm+' today or your streak will end',
    icon:'icons/icon-192.png',badge:'icons/badge-96.png',
    tag:'gupshup-streak-'+id,data:{chat:id}});
   sent[id]=today;changed=true;}
  if(changed)lsSet('streakReminded',sent);
 }catch(e){}
}

/* v126 fun: confetti — halki, canvas-free, Reduce motion ka ehtaram */
function funConfetti(n){
 try{
  if(document.body.classList.contains('reduce-motion'))return;
  const cols=['#ffcf00','#ff3d7f','#00d4ff','#2bff6a','#ff7a18','#a55bff'];
  const box=document.createElement('div');box.className='confettibox';
  for(let i=0;i<(n||36);i++){const p=document.createElement('i');
   p.style.left=(Math.random()*100)+'vw';p.style.background=cols[i%cols.length];
   p.style.animationDelay=(Math.random()*.35)+'s';p.style.animationDuration=(1.1+Math.random()*.9)+'s';
   p.style.transform='rotate('+(Math.random()*360)+'deg)';
   if(i%3===0)p.style.borderRadius='50%';box.appendChild(p);}
  document.body.appendChild(box);setTimeout(()=>box.remove(),2600);
 }catch(e){}
}
function streakMilestoneCheck(){
 try{
  const done=lsGet('streakCelebrated',{});
  for(const[id,st]of Object.entries(friendStreaks)){
   for(const[days]of STREAK_REWARDS){
    if(st.count>=days&&!done[id+'-'+days]){
     done[id+'-'+days]=1;lsSet('streakCelebrated',done);
     const nm=profiles[id]?.name||'';
     funConfetti(60);toast('🎉 '+days+' '+(LANG==='ur'?'din ki streak! Khaas sticker khul gaya':'day streak! Special sticker unlocked')+(nm?' · '+nm:''));}}}
 }catch(e){}
}
let actCat='all';
function renderActivity(){
 view={kind:'activity'};
 const s=actStore(),unread=actUnread(),st=streakInfo();
 const ACT_CATS=[['all','All'],['videos','Videos'],['follows','Follows'],
  ['friends','Friends'],['status','Status'],['mentions','Mentions']];
 const catOf=k=>['vlike','vcomment','vreply','clike','vsave','vshare','vrepost'].includes(k)?'videos'
  :k==='follow'?'follows':['request','accepted'].includes(k)?'friends'
  :['statuslike','statusnew'].includes(k)?'status':k==='mention'?'mentions':'other';
 const shownItems=actCat==='all'?s.items:s.items.filter(i=>catOf(i.kind)===actCat);
 const mon=typeof monCachedStats==='function'?monCachedStats():null;
 const rows=shownItems.map(i=>{
  const p=profiles[i.from]||{name:'User',username:''};
  const isNew=i.at>(s.seenAt||0);
  return `<button class="actrow ${isNew?'new':''}" data-act="${esc(i.id)}">
   <span class="avwrap">${av(p)}</span>
   <span class="grow"><span class="acttx"><b class="name">${esc(p.name||'User')}</b>
   ${esc(actTxt(i.kind))}${i.text?' <span class="actq">“'+esc(i.text)+'”</span>':''}</span>
   <span class="acttime">${ACT_IC[i.kind]||''} ${agoRoman(i.at)}</span></span>
   ${isNew?'<span class="actdot"></span>':''}</button>`}).join('');
 app.innerHTML=`<div class="chathead"><button class="iconbtn backbtn" id="actBack">${ic('back',26)}</button>
  <div class="grow" style="padding-left:4px"><div class="nm">Activity</div>
  <div class="sub">${unread?unread+' nayi khabrein':'Sab parh liya'}</div></div>
  <button class="iconbtn" id="actReadAll" aria-label="Sab parha hua kar do">${ic('check',24)}</button></div>
 <div class="main actmain">
  <div class="actcards">
   <div class="actcard"><div class="actbig">🔥 ${st.count}</div>
    <div class="actsmall">Din ka streak${st.best>st.count?' · sab se lamba '+st.best:''}</div>
    <div class="actsmall muted">Roz app kholo, streak barhta rahega</div></div>
   <div class="actcard"><div class="actbig">🔥 ${bestFriendStreak()}</div>
    <div class="actsmall">${LANG==='ur'?'dost ke saath sab se lambi streak':'longest streak with a friend'}</div>
    <div class="actsmall muted">${LANG==='ur'?'7, 30 aur 100 din par khaas sticker khulenge':'Special stickers unlock at 7, 30 and 100 days'}</div></div>
   <div class="actcard"><div class="actbig">${mon?fmtN(mon.followers||0):'·'} / 10,000</div>
    <div class="actsmall">Followers · ${mon?fmtN(mon.likes||0):'·'} / 1,000,000 likes</div>
    <div class="actsmall muted">Monetize ki shartein</div></div>
  </div>
  <div class="actchips">${ACT_CATS.map(([k,l])=>`<button class="fchip${actCat===k?' on':''}" data-actcat="${k}">${l}</button>`).join('')}</div>
  ${rows||'<div class="empty"><div class="big">🔔</div>Abhi koi activity nahi hai.<br>Video lagao, dost banao — like, comment, follow sab yahan aayega.</div>'}
 </div>`;
 $('#actBack').onclick=()=>{view=null;render()};
 document.querySelectorAll('[data-actcat]').forEach(b=>b.onclick=()=>{actCat=b.dataset.actcat;renderActivity()});
 $('#actReadAll').onclick=()=>{const x=actStore();x.seenAt=Date.now();actSave(x);
  paintActBadges();renderActivity()};
 document.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{
  const item=actStore().items.find(i=>i.id===b.dataset.act);
  if(item)actOpen(item)});
 if(typeof monetizeStats==='function'&&!renderActivity._monBusy){
  renderActivity._monBusy=true;
  monetizeStats().then(st=>{renderActivity._monBusy=false;
   if(view&&view.kind==='activity'&&st&&((st.followers||0)!==(mon?.followers||0)
     ||(st.likes||0)!==(mon?.likes||0)))renderActivity()})
   .catch(()=>{renderActivity._monBusy=false})};
}
/* dost online aaye to ishara — har dost ke liye 30 minute mein ek dafa */
const onlineToastAt={};
function friendOnlinePing(id){
 if(!me||id===me.id||!friendIds().includes(id))return;
 if(settings().notifications.onlineFriends===false)return;
 if(gs2QuietNow())return;
 if(document.hidden)return;
 const now=Date.now();
 if(onlineToastAt[id]&&now-onlineToastAt[id]<30*60000)return;
 onlineToastAt[id]=now;
 const nm=profiles[id]?.name||'Dost';
 headsUp(av(profiles[id],'hu-av'),nm,(LANG==='ur'?'🟢 Online aa gaya hai — chat karo':'🟢 is online now — say hi'),
  ()=>{tab='chats';view=null;render();openChat(id)});
}

/* Settings -> Chhupayi chats: sahi emoji par chhupayi chats ki list.
   Tap = chat khule, lamba press = menu (sab se upar Chat wapas lao). */
function hiddenItems(){
 const cp=chatPrefs();let items=[];
 for(const id of friendIds().filter(x=>!blocks.includes(x))){
  const p=profiles[id];if(!p)continue;
  const cid=Object.keys(convs).find(c=>convs[c].includes(me.id)&&convs[c].includes(id));
  const last=cid?lastByConv[cid]:null;
  items.push({type:'chat',id,p,cid,last,unread:cid?(unreadByConv[cid]||0):0,ts:last?+new Date(last.created_at):0})}
 for(const g of groups.filter(g=>myGroups.includes(g.id))){
  const last=lastByGroup[g.id];
  items.push({type:'group',id:g.id,g,last,unread:0,ts:last?+new Date(last.created_at):+new Date(g.created_at)})}
 return items.filter(i=>isSecretKey(itemKey(i))).sort((a,b)=>b.ts-a.ts)}
function renderHiddenList(){
 const box=$('#hideList');if(!box)return;
 const items=hiddenItems();
 if(!items.length){box.innerHTML='<div class="empty">Koi chat chhupayi nahi hai</div>';return}
 box.innerHTML=items.map(i=>i.type==='chat'
  ?`<button class="row" data-hchat="${i.id}"><span class="avwrap">${av(i.p,'ring')}</span><div class="grow"><div class="name">${esc(i.p.name)}</div><div class="preview">@${esc(i.p.username)}</div></div></button>`
  :`<button class="row" data-hgroup="${i.id}"><span class="avwrap">${gav(i.g,'ring')}</span><div class="grow"><div class="name">${esc(i.g.name)}</div><div class="preview">Group</div></div></button>`).join('');
 const wire=(sel,fn)=>box.querySelectorAll(sel).forEach(b=>{
  const i=items.find(x=>String(x.id)===b.dataset.hchat||String(x.id)===b.dataset.hgroup);
  let t=null,long=false;
  b.onclick=()=>{if(!long)fn(i)};
  b.onpointerdown=()=>{long=false;t=setTimeout(()=>{long=true;chatMenu(i)},550)};
  b.onpointerup=b.onpointerleave=()=>clearTimeout(t)});
 wire('[data-hchat]',i=>openChat(i.id));
 wire('[data-hgroup]',i=>{view={kind:'group',id:i.id,title:i.g.name};renderView()});
}
function settingsPage(k){
 view={kind:'settings',page:k};
 const s=settings();
 let body='';
 const sw=(path,val)=>`<button class="switch ${val?'on':''}" data-sw="${path}" aria-label="toggle"></button>`;
 const line=(t,d,ctl)=>`<div class="setrow"><span class="grow"><div class="t">${t}</div>${d?`<div class="d">${d}</div>`:''}</span>${ctl}</div>`;
 const choice=(path,t,d,opts,val)=>`<button class="setrow" data-choice="${path}" data-title="${esc(t)}" data-opts='${esc(JSON.stringify(opts))}'>
  <span class="grow"><div class="t">${t}</div><div class="d">${d?esc(d)+' · ':''}<span class="green">${esc((opts.find(o=>o[0]===val)||[])[1]||val)}</span></div></span><span class="chev">›</span></button>`;
 const sect=t=>`<div class="secttl" style="padding-top:16px">${t}</div>`;
 const privOpts=[['sab',PRIVLBL.sab],['dost',PRIVLBL.dost],['koi',PRIVLBL.koi]];
 if(k==='profile')body=`<div style="text-align:center;padding:14px"><span id="sPrev">${av(me,'lg')}</span>
  <div class="small muted" style="margin-top:6px">@${esc(me.username)}</div></div>
  <div style="padding:0 20px"><div class="field"><label>Naam</label><input id="sName" value="${esc(me.name)}"></div>
  <div class="field"><label>Username (8+ harf, abc + 123)</label><input id="sUser" value="${esc(me.username)}" autocapitalize="none"><div class="err" id="sUErr"></div><div class="chips" id="sUSug"></div></div>
  <div class="field"><label>About</label><input id="sAbout" value="${esc(me.about||'')}" placeholder="Assalamualaikum!"></div>
  <div class="field"><label>Sheher (badloge to naye sheher ke room mein chale jaoge)</label>${cityFieldHtml('sCity',me.city)}</div>
  <div class="field"><label>Profile cover photo</label>
 <button type="button" class="btn ghost" id="sCoverBtn">Cover Photo Chuno</button>
 <input id="sCover" type="file" accept="image/*" hidden></div>
  <div class="field"><label>Profile color</label>
  <div class="chips" id="sColors">${['#00a844','#0077ff','#7a2fd0','#e91e63','#ff8a00','#00bfa5','#c2185b','#3949ab'].map(c=>
   `<button type="button" class="chip" data-pcolor="${c}" style="background:${c};color:#fff;border-color:transparent;width:44px;height:34px;border-radius:12px">${(privOf(me).profileColor||'#00a844')===c?'✓':''}</button>`).join('')}</div></div>
  <div class="field"><label>Photo badlo</label>
 <button type="button" class="btn ghost" id="sPhotoBtn"> Photo Chuno aur Crop Karo</button>
 <input id="sPhoto" type="file" accept="image/*" hidden></div>
  <button class="btn" id="sSave" style="margin:14px 0">Save Karo</button></div>`;
 else if(k==='account'){
  const providers=(user&&user.app_metadata&&user.app_metadata.providers)||[];
  const isGoogle=providers.includes('google');
  body=sect('Account ki maloomat')
   +line('Email',esc(user&&user.email||'—'),'')
   +line('Login ka tareeqa',isGoogle?'Google se login hai':'Email aur password se login hai','')
   +line('Username','@'+esc(me.username),'')
   +`<button class="setrow" id="changeEmailRow"><span class="grow"><div class="t">Change email</div><div class="d">A confirmation link is sent to the new email</div></span><span class="chev">›</span></button>`
   +sect('Password')
   +(isGoogle
     ?`<div class="card">Tumhara account <b>Google</b> se hai, is liye password yahan se nahi badlega. Password badalna ho to apne Google account ki settings se badlo.</div>`
     :`<div style="padding:0 20px"><div class="field"><label>Naya password</label><input id="pwNew" type="password" autocomplete="new-password" placeholder="Kam se kam 6 harf"></div>
       <div class="field"><label>Naya password dobara likho</label><input id="pwNew2" type="password" autocomplete="new-password" placeholder="Dobara wahi password"></div>
       <button class="btn" id="pwGo" style="margin:8px 0 14px">Password Badlo</button></div>`)
   +sect('Khatarnaak hissa')
   +`<div class="card">Account delete karne se tumhari <b>profile, photo, videos, status, likes, followers aur dost</b> khatam ho jayenge aur tum sab ki list se ghayab ho jaoge. Jo chats dusron ke paas hain woh unke paas reh sakti hain.<br><br>
     <button class="btn danger" id="delAcc"> Mera Account Delete Karo</button></div>`;
 }
 else if(k==='privacy')body=sect('Kaun kya dekh sakta hai')
  +choice('privacy.online','Last seen & online','Online hona aur aakhri dafa kab aaye',privOpts,s.privacy.online)
  +choice('privacy.photo','Profile photo','Tumhari photo kaun dekh sakta hai',privOpts,s.privacy.photo)
  +choice('privacy.about','About','Tumhara about kaun dekh sakta hai',privOpts,s.privacy.about)
  +`<button class="setrow" id="statusPrivRow"><span class="grow"><div class="t">Status kis kis ko dikhe</div>
   <div class="d">Video status kaun dekh sakta hai · <span class="green">${esc(audienceLabel(statusAudienceOf(me)))}</span></div></span><span class="chev">›</span></button>`
  +sect('Videos / Followers')
  +line('Following list hide karo','On karo to koi nahi dekh sakega tum kin logon ko follow karte ho. Followers ki list aur ginti sab ko dikhegi',sw('privacy.hideFollowing',!!s.privacy.hideFollowing))
  +sect('Kaun rabta kar sakta hai')
  +choice('privacy.requests','Friend requests','Request kaun bhej sakta hai',privOpts,s.privacy.requests)
  +choice('privacy.groups','Groups','Group mein kaun add kar sakta hai',privOpts,s.privacy.groups)
  +sect('Messages')
  +line('Read receipts (neelay tick)','Band karo to na dusre ko tumhare neelay (seen wale) tick dikhenge, na tumhein unke',sw('privacy.readReceipts',s.privacy.readReceipts!==false))
  +choice('privacy.defaultDisappear','Default message timer','New chats delete messages after this time',[['0','Off'],['86400','24 hours'],['604800','7 days'],['7776000','90 days']],String(s.privacy.defaultDisappear||0))
  +sect('Chhupayi chats')
  +`<button class="setrow" id="hideEmojiRow"><span class="grow"><div class="t">Chhupayi chats</div><div class="d">Chhupayi chats yahan se khulti hain</div></span><span class="chev">›</span></button>`
  +sect('Voice message')
  +`<button class="setrow" id="voiceAllowRow"><span class="grow"><div class="t">Voice ke liye Allow ek hi dafa</div><div class="d">Mic dabate hi recording direct start ho, Allow baar baar na aaye</div></span><span class="chev">›</span></button>`
  +sect('Blocked contacts')
  +`<button class="setrow" id="goBlock"><span class="grow"><div class="t">Blocked</div><div class="d">${blocks.length?blocks.length+' log block hain':'Koi block nahi hai'}</div></span><span class="chev">›</span></button>`
  +`<p class="small muted" style="padding:14px 20px;line-height:1.6"> Note: ye settings app ke andar sab par lagti hain. Photo ka purana link kisi ke paas ho to woh link se khul sakta hai.</p>`;
 else if(k==='hidechats'){
  const cp=chatPrefs(),cur=globalSecretEmoji(cp);
  const hiddenCount=new Set([...Object.keys(cp.secret||{}),...(cp.hidden||[]),...(cp.locked||[])]).size;
  body=`<div style="text-align:center;padding:26px 24px 6px;color:var(--muted,#8696a0)">${ic('lock',44)}
   <p class="small" style="line-height:1.7;margin-top:12px">Chhupayi chats chat list mein nahi dikhtin. Woh sirf yahan se khulti hain — apna khufiya emoji likho to chhupayi chats saamne aa jayengi.</p></div>`
  +sect('Khufiya emoji')
  +`<div style="padding:0 20px">
    ${cur?`<div class="field"><label>Pehle purana khufiya emoji likho</label>
    <input id="hideEmojiOld" placeholder="Phone ke keyboard se emoji likho" maxlength="8" autocomplete="off" style="font-size:20px;text-align:center"></div>`:''}
    <div class="field"><label>${cur?'Khufiya emoji badlo':'Khufiya emoji set karo'}</label>
    <input id="hideEmojiIn" placeholder="Phone ke keyboard se emoji likho" maxlength="8" autocomplete="off" style="font-size:20px;text-align:center"></div>
    <button class="btn" id="hideEmojiSave" style="margin:6px 0 4px">${cur?'Emoji Badlo':'Emoji Set Karo'}</button>
    <p class="small muted" style="line-height:1.6">Emoji sirf is phone par save hota hai. Yaad rakhna — yehi emoji likhne se chhupayi chats khulti hain.</p></div>`
  +(cur?sect('Chhupayi chats kholo')
   +`<div style="padding:0 20px"><div class="field"><label>Apna khufiya emoji likho</label>
     <input id="hideOpenIn" placeholder="Phone ke keyboard se emoji likho" maxlength="8" autocomplete="off" style="font-size:20px;text-align:center"></div>
     <button class="btn ghost" id="hideOpenBtn" style="margin:6px 0 4px">Chhupayi Chats Kholo</button></div>
     <div id="hideList"></div>`:'');
 }
 else if(k==='notif')body=sect('Notifications')
  +line('Message notifications','Private chat ke naye message',sw('notifications.messages',s.notifications.messages))
  +line('Group notifications','Group ke naye message',sw('notifications.groups',s.notifications.groups))
  +line('Room notifications','City, Pakistan aur World rooms',sw('notifications.rooms',s.notifications.rooms))
  +line('Friend request notification','Koi dost banne ki request bheje to khabar mile',sw('notifications.requests',s.notifications.requests!==false))
  +line('Status like notification','Koi tumhara status like kare to khabar mile',sw('notifications.likes',s.notifications.likes!==false))
  +line('Comment notifications','Someone comments on your video',sw('notifications.comments',s.notifications.comments!==false))
  +line('New follower notifications','Someone starts following you',sw('notifications.followers',s.notifications.followers!==false))
  +line('Mention notifications','Someone mentions you',sw('notifications.mentions',s.notifications.mentions!==false))
  +line('Reaction notifications','Someone reacts to your message',sw('notifications.reactions',s.notifications.reactions!==false))
  +line('New status notifications','A friend posts a new status',sw('notifications.statusNew',s.notifications.statusNew!==false))
  +line('Video like notifications','Koi tumhari video like kare to khabar mile',sw('notifications.videoLikes',s.notifications.videoLikes!==false))
  +line('Comment like notifications','Koi tumhara comment like kare to khabar mile',sw('notifications.commentLikes',s.notifications.commentLikes!==false))
  +line('Save notifications','Koi tumhari video save kare to khabar mile',sw('notifications.saves',s.notifications.saves!==false))
  +line('Share notifications','Koi tumhari video share kare to khabar mile',sw('notifications.shares',s.notifications.shares!==false))
  +line('Repost notifications','Koi tumhari video repost kare to khabar mile',sw('notifications.reposts',s.notifications.reposts!==false))
  +line('Dost online notification','Dost online aaye to ishara mile',sw('notifications.onlineFriends',s.notifications.onlineFriends!==false))
  +line('Call notifications','Koi call kare to khabar mile',sw('notifications.calls',s.notifications.calls!==false))
  +sect('Quiet hours')
  +line('Quiet hours','Is waqt mein awaaz aur vibration band rahegi, khabar phir bhi aayegi',sw('notifications.quietOn',!!s.notifications.quietOn))
  +choice('notifications.quietFrom','Quiet hours start','',Array.from({length:24},(_,h)=>[String(h),(h%12||12)+':00 '+(h<12?'AM':'PM')]),String(s.notifications.quietFrom??'23'))
  +choice('notifications.quietTo','Quiet hours end','',Array.from({length:24},(_,h)=>[String(h),(h%12||12)+':00 '+(h<12?'AM':'PM')]),String(s.notifications.quietTo??'7'))
  +line('App band ho to bhi notification','Message aaye to phone par awaaz ke saath notification aaye, app band ho tab bhi. Pehli dafa ijazat mangega',sw('notifications.phone',s.notifications.phone))
  +`<div class="card"><b>Notification ki haalat</b><br><span id="pushStatus">Check ho raha hai…</span><br><br>
    <button class="btn ghost" id="pushTest"> Notification Test Karo</button></div>`
  +line('Message preview','Notification mein message bhi dikhe',sw('notifications.preview',s.notifications.preview))
  +`<button class="setrow" id="lockRow"><span class="grow"><div class="t">Screen ke upar notification pop karo</div><div class="d">Message aate hi screen ke upar dikhe, band screen par bhi — phone mein ye setting on karo</div></span><span class="chev">›</span></button>`
  +sect('Awaaz aur vibration')
  +line('Sound','Notification ki awaaz baje',sw('notifications.sound',s.notifications.sound))
  +`<button class="setrow" id="toneRow"><span class="grow"><div class="t">Notification tone</div><div class="d">Saari awaazein sun kar pasand ki chuno · <span class="green" id="toneCur">${toneOf(s.notifications.tone==='default'?'gupshup':s.notifications.tone).emoji} ${toneOf(s.notifications.tone==='default'?'gupshup':s.notifications.tone).label}</span></div></span><span class="chev">›</span></button>`
  +line('Vibration','Message aane par phone vibrate kare',sw('notifications.vibration',s.notifications.vibration))
  +`<button class="setrow" id="vibRow"><span class="grow"><div class="t">Vibration ka andaaz</div><div class="d">Phone kaisa vibrate kare · <span class="green" id="vibCur">${(VIB_PATTERNS.find(x=>x.id===(s.notifications.vibPattern||'tez'))||VIB_PATTERNS[0]).emoji} ${(VIB_PATTERNS.find(x=>x.id===(s.notifications.vibPattern||'tez'))||VIB_PATTERNS[0]).label}</span></div></span><span class="chev">›</span></button>`
  +sect('Rooms mute karo')
  +[['city','Mera Sheher Room'],['pakistan','Pakistan Room'],['world','World Room']]
   .map(([p,t])=>line(t,'Mute karo to is room ki notification nahi aayegi',sw('roomsMuted.'+p,!!s.roomsMuted[p]))).join('');
 else if(k==='chats')body=sect('Dikhawat (Display)')
  +choice('chats.theme','Theme','App ka rang',[['dark','Dark Navy '],['green','Green '],['blue','Blue '],['light','Light ']],s.chats.theme)
  +`<button class="setrow" id="wpHomeRow"><span class="grow"><div class="t"> Home screen wallpaper</div><div class="d">Sirf home screen ke peeche apni photo ya mazay wala design</div></span><span class="chev">›</span></button>`
  +`<button class="setrow" id="wpChatRow"><span class="grow"><div class="t"> Chat wallpaper</div><div class="d">Sirf chatting screen ke peeche, home se bilkul alag</div></span><span class="chev">›</span></button>`
  +choice('chats.fontSize','Font size','Message ke harf kitne bare hon',[['small','Chota'],['normal','Normal'],['large','Bada']],s.chats.fontSize)
  +sect('Chat settings')
  +line('Enter se message bhejo','Keyboard ka enter dabane par send ho',sw('chats.enterToSend',s.chats.enterToSend))
  +line('Media auto-download','Photo khud load ho jaye. Band karo to photo tap karne par khulegi',sw('chats.mediaAuto',s.chats.mediaAuto))
  +sect('Chat backup')
  +`<div class="card">Apni saari private aur group chats ek file mein download kar lo, apne paas mehfooz rakhne ke liye.<br><br>
    <button class="btn ghost" id="exportChats"> Meri Chats Download Karo</button></div>`;
 else if(k==='storage')body=`<div class="card" id="storageInfo">Hisab ho raha hai…</div>
  <div class="card"><b>Cache saaf karo</b><br>Phone mein save app ki purani files saaf ho jayengi. Chats aur account ko kuch nahi hoga.<br><br>
  <button class="btn ghost" id="clearCache">Is Phone Ka Cache Saaf Karo</button></div>
  <div class="card">Chats aur photos server (Supabase free plan) par save hote hain: 500 MB database, 1 GB files.</div>`;
 else if(k==='block')body=blocks.length?blocks.map(id=>`<div class="row">${av(profiles[id])}<div class="grow"><div class="name">${esc(profiles[id]?.name||'User')}</div><div class="preview">@${esc(profiles[id]?.username||'')}</div></div><button class="btn sm" data-unblock="${id}">Unblock</button></div>`).join('')
  :'<div class="empty"><div class="big"></div>Koi block nahi hai</div>';
 else body=sect('Aksar sawal (FAQ)')
  +[['Dost kaise banayen?','Upar add wale button se username (ID) likh kar dost dhoondho aur friend request bhejo. Woh Accept kare to hi private chat khulegi.'],
    ['Google se login kaise hoga?','Logout karke login screen par "Google Se Login Karo" dabao. Ek dafa login ho jaye to app seedha khulti hai.'],
    ['Status kaun dekh sakta hai?','Tum khud chunte ho: Status page ke upar "kis kis ko dikhana hai" wale option se sab ko, sirf doston ko, kuch logon ko chhupa kar, ya sirf chune hue logon ko. Status sirf video hota hai aur 24 ghante baad khud hat jata hai.'],
    ['Koi tang kare to kya karoon?','Us ki profile khol kar Block aur Report karo. Block ke baad woh tumhein message nahi kar sakega.'],
    ['App band ho to notification aayegi?','Haan, Settings → Notifications mein "App band ho to bhi notification" on karo aur ijazat do. App home screen par install ho to sab se acha chalta hai. Notification par Reply likh kar wahin se jawab bhi ja sakta hai. App khuli ho to GupShup ki apni awaaz bajti hai; app poori band ho to awaaz phone khud deta hai, woh phone ki setting se badalti hai. Message preview, sound aur vibration ki settings app khuli/background mein lagti hain; band app mein phone ki notification category sab se zyada asar karti hai.'],
    ['Call kaise hogi?','Dost ki private chat kholo, upar voice call aur video call ke button hain. App band ho to call ki notification aa sakti hai, lekin ring nahi bajegi — notification tap karke app kholo, phir call uthao. Mobile data par call na lage to WiFi par try karo.']]
   .map(([q,a])=>`<details class="faq"><summary>${q}</summary><p>${a}</p></details>`).join('')
  +sect('Madad aur maloomat')
  +`<a class="setrow" href="mailto:tehsinu297@gmail.com?subject=GupShup%20help"><span class="grow"><div class="t">Support se rabta karo</div><div class="d">Email bhejo, jawab milega</div></span><span class="chev">›</span></a>
    <a class="setrow" href="privacy.html" target="_blank" rel="noopener"><span class="grow"><div class="t">Privacy Policy</div><div class="d">Tumhara data kaise istemal hota hai</div></span><span class="chev">›</span></a>
    <a class="setrow" href="terms.html" target="_blank" rel="noopener"><span class="grow"><div class="t">Terms of Service</div><div class="d">App ke usool</div></span><span class="chev">›</span></a>`
  +line('App version','GupShup Version '+APP_V,'');
 if(k==='creator')body='<div id="studioHead"></div><div id="creatorBox"></div>';
 if(k==='today')body='<div id="todayBox"></div>';
 if(k==='trending')body='<div id="trendBox"></div>';
 if(k==='quiz')body='<div id="quizBox"></div>';
 if(k==='referral')body='<div id="refBox"></div>';
 if(k==='admin')body='<div id="adminBox"></div>';
 const titles={profile:'Profile',creator:'Creator Studio',today:'Today on GupShup',trending:'Trending Pakistan',quiz:'Daily Quiz',referral:'Invite Friends',admin:'Owner Dashboard',account:'Account',privacy:'Privacy',notif:'Notifications',chats:'Chats',storage:'Storage and data',block:'Blocked contacts',help:'Help',hidechats:'Chhupayi chats'};
 app.innerHTML=`<div class="chathead"><button class="iconbtn" id="backBtn">${ic('back',23)}</button>
 <div class="grow" style="padding-left:4px"><div class="nm">${titles[k]||'Settings'}</div></div></div>
 <div class="main">${body}</div>`;
 $('#backBtn').onclick=()=>{if(k==='block'||k==='hidechats'){settingsPage('privacy')}else if(k==='quiz'){settingsPage('today')}else{view=null;tab='settings';render()}};
 const setPath=async(path,val)=>{
  const[a,b]=path.split('.');const cur=settings();cur[a][b]=val;
  if(path==='privacy.status')cur.privacy.statusSet=true; /* user ne khud chuna hai */
  const ok=await saveSettings(cur);applyLook();
  if(ok)toast('Setting save ho gayi');
 };
 document.querySelectorAll('[data-choice]').forEach(btn=>btn.onclick=()=>{
  const opts=JSON.parse(btn.dataset.opts),path=btn.dataset.choice;
  const[a,b]=path.split('.'),cur=settings()[a][b];
  sheet(`<h3>${esc(btn.dataset.title)}</h3>${opts.map(([v,l])=>`
   <button class="setrow" data-opt="${esc(v)}"><span class="grow"><div class="t">${esc(l)}</div></span>
   <span class="radio ${cur===v?'on':''}"></span></button>`).join('')}`,()=>{
   document.querySelectorAll('[data-opt]').forEach(o=>o.onclick=async()=>{
    closeSheet();await setPath(path,o.dataset.opt);
    if(path==='notifications.tone')playTone(o.dataset.opt);
    settingsPage(k);
   });
  });
 });
 document.querySelectorAll('[data-sw]').forEach(b=>b.onclick=async()=>{
  const on=!b.classList.contains('on');
  if(b.dataset.sw==='notifications.phone'){
   if(on){if(!await enablePush())return}
   else await disablePush();
  }
  b.classList.toggle('on',on);setPath(b.dataset.sw,on);
  if(b.dataset.sw==='notifications.vibration'&&on&&navigator.vibrate)navigator.vibrate(60);
 });
 const tr=$('#toneRow');if(tr)tr.onclick=tonePickerSheet;
 const lr=$('#lockRow');if(lr)lr.onclick=()=>sheet(`<h3>Screen ke upar notification pop karo</h3>
  <p class="small" style="line-height:1.8">Message screen ke upar pop hoga ya sirf upar wali patti (shade) mein rahega — ye phone ki notification setting tay karti hai, app code se nahi badal sakti. Ek dafa ye kar do, phir har message upar pop hoga:</p>
  <p class="small" style="line-height:1.9"><b>Sab se asaan tareeqa:</b><br>
  1. Upar se screen neeche kheench kar GupShup ki koi notification dhoondho<br>
  2. Us notification par <b>lamba press</b> karo, phir <b>Settings / gear</b> wala nishan dabao<br>
  3. Wahan jo category dikhe us par tap karo aur <b>Urgent</b> chuno — kuch phones mein is ka naam <b>Pop on screen</b>, <b>Floating notifications</b> ya <b>Heads-up</b> hota hai, woh <b>ON</b> karo<br>
  4. Usi jagah <b>Sound</b> ON karke awaaz chuno aur <b>Vibrate</b> ON karo — bina awaaz/vibration ke phone pop nahi karta<br>
  5. <b>Lock screen → Show content</b> chuno taake band screen par naam aur message dikhe</p>
  <p class="small" style="line-height:1.9"><b>Notification na mile to:</b> Phone <b>Settings → Apps → GupShup</b> (na mile to <b>Chrome</b>) → <b>Notifications</b> ON karo, phir andar wali category par tap karke upar wala <b>Urgent / Pop on screen</b> ON karo.<br>
  Saath ye bhi: <b>Battery → Unrestricted</b> karo aur <b>Do Not Disturb</b> band rakho, warna pop aur awaaz ruk jate hain.</p>
  <p class="small muted" style="line-height:1.7">App ki taraf se sab tayyar hai: har message ki notification foran awaaz aur vibration ke saath aati hai. Bas phone ki ye ek setting on honi chahiye.</p>
  <button class="btn" id="lockTest">Abhi Test Karo</button>`,()=>{
   const lt=$('#lockTest');if(lt)lt.onclick=()=>{closeSheet();testPush()};});
 const vr=$('#vibRow');if(vr)vr.onclick=vibPickerSheet;
 if(k==='creator'){const sh=$('#studioHead');if(sh)gs2StudioHead(sh);
  const box=$('#creatorBox');if(box)renderAnalytics(box)}
 if(k==='today'){const box=$('#todayBox');if(box)gs2RenderToday(box)}
 if(k==='trending'){const box=$('#trendBox');if(box)gs2RenderTrending(box)}
 if(k==='quiz'){const box=$('#quizBox');if(box)gs2RenderQuiz(box)}
 if(k==='referral'){const box=$('#refBox');if(box)gs2RenderReferral(box)}
 if(k==='admin'){const box=$('#adminBox');if(box)gs2RenderAdmin(box)}
 const pt=$('#pushTest');if(pt){pushStatusText().then(t=>{const el=$('#pushStatus');if(el)el.textContent=t});pt.onclick=testPush}
 const spr=$('#statusPrivRow');if(spr)spr.onclick=()=>statusAudienceSheet(()=>settingsPage('privacy'));
 const wph=$('#wpHomeRow');if(wph)wph.onclick=()=>wallpaperSheet('home');
 const wpc=$('#wpChatRow');if(wpc)wpc.onclick=()=>wallpaperSheet('chat');
 const gb=$('#goBlock');if(gb)gb.onclick=()=>settingsPage('block');
 const ce=$('#changeEmailRow');if(ce)ce.onclick=()=>sheet(`<h3>Change email</h3>
  <div class="field"><label>New email</label><input id="ceNew" type="email" placeholder="you@email.com"></div>
  <button class="btn" id="ceGo">Send confirmation link</button>`,()=>{
  $('#ceGo').onclick=async()=>{const v=$('#ceNew').value.trim();
   if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v))return toast('Write a correct email');
   const{error}=await sb.auth.updateUser({email:v});
   closeSheet();toast(error?'Could not change email':'Confirmation link sent to '+v)}});
 const her=$('#hideEmojiRow');if(her)her.onclick=()=>settingsPage('hidechats');
 const hes=$('#hideEmojiSave');if(hes)hes.onclick=()=>{
  const curEmoji=globalSecretEmoji();
  if(curEmoji&&!pendingHideKeys){
   const oldE=cleanEmoji($('#hideEmojiOld')?.value||'');
   if(oldE!==curEmoji){toast('Purana emoji theek nahi hai');$('#hideEmojiOld')?.focus();return}
  }
  const e=cleanEmoji($('#hideEmojiIn').value);
  if(!e){toast('Phone ke keyboard se ek emoji likho');$('#hideEmojiIn').focus();return}
  setSecretEmoji(e);
  if(pendingHideKeys){const keys=pendingHideKeys;pendingHideKeys=null;
   applyHideEmoji(keys,e);searchQ='';tab='chats';view=null;renderChats();toast('Chat chhup gayi');return}
  toast('Emoji save ho gaya');settingsPage('hidechats')};
 const hob=$('#hideOpenBtn');if(hob)hob.onclick=()=>{
  const e=cleanEmoji($('#hideOpenIn').value);
  if(!e||e!==globalSecretEmoji()){toast('Emoji theek nahi hai');$('#hideOpenIn').focus();return}
  hiddenUnlocked=true;renderHiddenList()};
 const varow=$('#voiceAllowRow');if(varow)varow.onclick=()=>sheet(`<h3>Voice ke liye Allow ek hi dafa</h3>
  <button class="btn" id="micAllowNow" style="margin:4px 0 12px">Abhi Mic Allow Karo</button>
  <p class="small" style="line-height:1.9">Mic dabate hi recording direct start hogi, bas ek dafa ye pakka kar do:<br>
  1. Allow wala box aaye to sirf <b>Allow</b> dabao — <b>Allow this time</b> wala nahi, woh ek dafa ki ijazat hoti hai aur phir dobara maangta hai<br>
  2. App ko <b>home screen par install</b> karke wahan se kholo, browser tab se nahi — install wali app mein ijazat pakki yaad rehti hai</p>
  <p class="small muted" style="line-height:1.7">Ye ek dafa ho jaye to phone ijazat yaad rakh leta hai aur phir mic dabate hi voice direct start hoti hai, Allow wala box nahi aata.</p>`);
 const man=$('#micAllowNow');if(man)man.onclick=async()=>{
  try{
   const stream=await navigator.mediaDevices.getUserMedia({audio:true});
   stream.getTracks().forEach(t=>t.stop());
   closeSheet();toast('Mic allow ho gaya');
  }catch(e){toast('Mic allow nahi hua — phone settings mein GupShup ko mic ki ijazat do')}};
 document.querySelectorAll('[data-unblock]').forEach(b=>b.onclick=async()=>{
  await sb.from('blocks').delete().eq('blocker',me.id).eq('blocked',b.dataset.unblock);
  await loadAll();settingsPage('block');toast('Unblock ho gaya')});
 const cc=$('#clearCache');if(cc)cc.onclick=async()=>{
  const ks=await caches.keys();await Promise.all(ks.map(x=>caches.delete(x)));
  try{['gupshup_feed_cache','gupshup_msgs_cache','gupshup_cache']
   .forEach(k=>localStorage.removeItem(k));
   Object.keys(localStorage).filter(k=>k.startsWith('gupshup_cp_'))
    .forEach(k=>localStorage.removeItem(k));}catch(e){}
  try{lsSet('offline',[])}catch(e){}
  toast('Cache saaf ho gaya');settingsPage('storage')};
 const si=$('#storageInfo');
 if(si)(async()=>{
  let est='maloom nahi',quota='';
  try{const e=await navigator.storage.estimate();
   est=(e.usage/1048576).toFixed(2)+' MB';
   if(e.quota)quota=' / '+(e.quota/1073741824).toFixed(1)+' GB jagah mili hai';
  }catch(err){}
  let lsBytes=0;for(const key of Object.keys(localStorage))lsBytes+=(localStorage.getItem(key)||'').length;
  const since24=new Date(Date.now()-864e5).toISOString();
  const[ph,st]=await Promise.all([
   sb.from('messages').select('id',{count:'exact',head:true}).eq('sender',me.id).like('body','[photo]%'),
   sb.from('statuses').select('id',{count:'exact',head:true}).eq('user_id',me.id).gte('created_at',since24)]);
  si.innerHTML=`<b>Is phone par GupShup ki jagah</b><br><br>
    App ka data: <b>${est}</b>${quota}<br>
    Save settings: <b>${(lsBytes/1024).toFixed(1)} KB</b><br>
    Tumhari bheji photos: <b>${ph.count??0}</b><br>
    Tumhare status (24 ghante): <b>${st.count??0}</b>`;
 })();
 const ex=$('#exportChats');
 if(ex)ex.onclick=async()=>{
  ex.disabled=true;ex.textContent='Chats ikathi ho rahi hain…';
  try{
   const myConvIds=Object.keys(convs).filter(c=>convs[c].includes(me.id));
   const lines=['GupShup Chat Backup','@'+me.username+' · '+new Date().toLocaleString(),''];
   const fetchAll=async(table,col,ids)=>{
    let out=[],from=0;
    while(true){
     const{data,error}=await sb.from(table).select('*').in(col,ids)
      .order('created_at').range(from,from+999);
     if(error)throw error;
     out=out.concat(data||[]);
     if(!data||data.length<1000)break;
     from+=1000;
    }
    return out;
   };
   if(myConvIds.length){
    const data=await fetchAll('messages','conversation_id',myConvIds);
    const byConv={};(data||[]).forEach(m=>{(byConv[m.conversation_id]??=[]).push(m)});
    for(const cid of myConvIds){
     const other=convs[cid].find(x=>x!==me.id);
     lines.push('=== '+(profiles[other]?.name||'Chat')+' (@'+(profiles[other]?.username||'')+') ===');
     (byConv[cid]||[]).forEach(m=>lines.push('['+new Date(m.created_at).toLocaleString()+'] '+(m.sender===me.id?'Tum':profiles[m.sender]?.name||'Dost')+': '+mediaLabel(m.body)));
     lines.push('');
    }
   }
   if(myGroups.length){
    const data=await fetchAll('group_messages','group_id',myGroups);
    const byG={};(data||[]).forEach(m=>{(byG[m.group_id]??=[]).push(m)});
    for(const gid of myGroups){
     const g=groups.find(x=>x.id===gid);
     lines.push('=== Group: '+(g?g.name:gid)+' ===');
     (byG[gid]||[]).forEach(m=>lines.push('['+new Date(m.created_at).toLocaleString()+'] '+(m.sender===me.id?'Tum':profiles[m.sender]?.name||'Member')+': '+mediaLabel(m.body)));
     lines.push('');
    }
   }
   const blob=new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'});
   const a=document.createElement('a');a.href=URL.createObjectURL(blob);
   a.download='gupshup-chats-'+me.username+'.txt';a.click();
   setTimeout(()=>URL.revokeObjectURL(a.href),4000);
   toast('Chats download ho gayi');
  }catch(err){toast('Backup nahi bana, dobara try karo')}
  ex.disabled=false;ex.textContent=' Meri Chats Download Karo';
 };
 const pwGo=$('#pwGo');
 if(pwGo)pwGo.onclick=async()=>{
  const p1=$('#pwNew').value,p2=$('#pwNew2').value;
  if(p1.length<6)return toast('Password kam se kam 6 harf ka rakho');
  if(p1!==p2)return toast('Dono password ek jaise nahi hain');
  pwGo.disabled=true;pwGo.textContent='Badal raha hai…';
  const{error}=await sb.auth.updateUser({password:p1});
  pwGo.disabled=false;pwGo.textContent='Password Badlo';
  if(error)return toast('Password nahi badla: '+error.message);
  $('#pwNew').value='';$('#pwNew2').value='';
  toast('Password badal gaya ');
 };
 const del=$('#delAcc');
 if(del)del.onclick=()=>{
  sheet(`<h3>Account delete karo?</h3>
   <p class="small muted" style="line-height:1.65">Ye wapas nahi aayega. Profile, photo, status aur dost khatam ho jayenge.<br>
   Pakka karne ke liye neeche <b>DELETE</b> likho.</p>
   <div class="field"><input id="delWord" placeholder="DELETE" autocapitalize="characters"></div>
   <button class="btn danger" id="delYes" style="margin-top:8px">Haan, Account Delete Karo</button>
   <button class="btn ghost" id="delNo" style="margin-top:10px">Nahi, Rehne Do</button>`,()=>{
   $('#delNo').onclick=closeSheet;
   $('#delYes').onclick=async()=>{
    if($('#delWord').value.trim()!=='DELETE')return toast('Pehle DELETE likho');
    const btn=$('#delYes');btn.disabled=true;btn.textContent='Delete ho raha hai…';
    try{
     const delTry=async(q)=>{try{await q}catch(e){}};
     /* apni videos/status ke file paths pehle ikathay karo */
     let mediaPaths=[];
     try{
      const[{data:myVids},{data:myStats}]=await Promise.all([
       sb.from('videos').select('video_url,cover_url').eq('user_id',me.id),
       sb.from('statuses').select('image_url').eq('user_id',me.id)]);
      mediaPaths=[...(myVids||[]).flatMap(v=>[storagePathOf(v.video_url),storagePathOf(v.cover_url)]),
       ...(myStats||[]).flatMap(x=>[storagePathOf(x.image_url),
        storagePathOf(statusMeta(x).ov?.m||'')])].filter(Boolean);
     }catch(e){}
     await delTry(sb.from('video_comments').delete().eq('user_id',me.id));
     await delTry(sb.from('video_comment_likes').delete().eq('user_id',me.id));
     await delTry(sb.from('video_likes').delete().eq('user_id',me.id));
     await delTry(sb.from('video_saves').delete().eq('user_id',me.id));
     await delTry(sb.from('video_reposts').delete().eq('user_id',me.id));
     await delTry(sb.from('video_shares').delete().eq('user_id',me.id));
     await delTry(sb.from('videos').delete().eq('user_id',me.id));
     await delTry(sb.from('status_likes').delete().eq('user_id',me.id));
     await delTry(sb.from('status_views').delete().eq('viewer_id',me.id));
     await delTry(sb.from('statuses').delete().eq('user_id',me.id));
     await delTry(sb.from('follows').delete().or(`follower_id.eq.${me.id},following_id.eq.${me.id}`));
     await delTry(sb.from('blocks').delete().or(`blocker.eq.${me.id},blocked.eq.${me.id}`));
     await delTry(sb.from('friendships').delete().or(`requester.eq.${me.id},addressee.eq.${me.id}`));
     await delTry(sb.from('group_members').delete().eq('user_id',me.id));
     await delTry(sb.from('push_subscriptions').delete().eq('user_id',me.id));
     await delTry(sb.from('reports').delete().eq('reporter',me.id));
     try{
      const{data:files}=await sb.storage.from('gupshup').list(me.id,{limit:1000});
      const all=[...new Set([...mediaPaths,
       ...(files||[]).map(f=>me.id+'/'+f.name)])];
      for(let i=0;i<all.length;i+=100)
       await sb.storage.from('gupshup').remove(all.slice(i,i+100));
     }catch(e){}
     const anon='deleted'+Math.floor(100000+Math.random()*900000);
     const{error}=await sb.from('profiles').update({
      name:'Deleted User',username:anon,photo_url:null,about:'',city:'Other',
      settings:{deleted:true,privacy:{photo:'koi',about:'koi',online:'koi',status:'koi',requests:'koi',groups:'koi',readReceipts:false}}}).eq('id',me.id);
     if(error)throw error;
     closeSheet();await sb.auth.signOut();
     try{['gupshup_cache','gupshup_feed_cache','gupshup_mon','gupshup_msgs_cache']
      .forEach(k=>localStorage.removeItem(k))}catch(e){}
     me=null;user=null;view=null;routedUserId=null;tab='chats';welcome();
     toast('Account delete ho gaya');
    }catch(err){btn.disabled=false;btn.textContent='Haan, Account Delete Karo';
     toast('Account delete nahi hua: '+err.message)}
   };
  });
 };
 const ss=$('#sSave');if(ss){const check=async()=>{const u=$('#sUser').value.trim().toLowerCase();let e=usernameError(u);$('#sUSug').innerHTML='';
   if(!e&&u!==me.username){const{data}=await sb.from('profiles').select('id').eq('username',u).maybeSingle();if(data)e='Ye username pehle se liya hua hai'}
   $('#sUErr').textContent=e||' Theek hai';$('#sUErr').className=e?'err':'ok';
   if(e){$('#sUSug').innerHTML=suggestions($('#sName').value,u).map(x=>`<button class="chip" data-u="${x}">@${x}</button>`).join('');
    document.querySelectorAll('#sUSug .chip').forEach(b=>b.onclick=()=>{$('#sUser').value=b.dataset.u;check()})}return !e};
  $('#sUser').oninput=check;
  bindCityField('sCity');
  let sBlob=null;
  $('#sPhotoBtn').onclick=()=>$('#sPhoto').click();
  let sCoverBlob=null,sColor=privOf(me).profileColor||'#00a844';
  const scb=$('#sCoverBtn');if(scb)scb.onclick=()=>$('#sCover').click();
  const sci=$('#sCover');if(sci)sci.onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
   const b=await cropPhoto(f);if(!b)return;sCoverBlob=b;toast('Cover tayyar hai, Save Karo dabao')};
  document.querySelectorAll('[data-pcolor]').forEach(b=>b.onclick=()=>{
   sColor=b.dataset.pcolor;
   document.querySelectorAll('[data-pcolor]').forEach(x=>x.textContent=x===b?'✓':'')});
  $('#sPhoto').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
   const b=await cropPhoto(f);if(!b)return;sBlob=b;
   $('#sPrev').innerHTML=`<span class="cropprev big" style="background-image:url(${URL.createObjectURL(b)})"></span>`;
   toast('Photo tayyar hai, Save Karo dabao')};
  ss.onclick=async()=>{
   if(!$('#sName').value.trim())return toast('Naam likho');
   if(!await check())return toast('Username theek karo');
   let photo_url=me.photo_url;
   if(sBlob){photo_url=await uploadPhoto(sBlob);if(!photo_url)return}
   const city=cityFieldValue('sCity');
   if(!city)return toast('Apne sheher ka naam likho');
   const cityChanged=normCity(me.city)!==city;
   const{error}=await sb.from('profiles').update({name:$('#sName').value.trim(),
    username:$('#sUser').value.trim().toLowerCase(),about:$('#sAbout').value.trim(),
    city,photo_url}).eq('id',me.id);
   if(error)return toast(error.message);
   if(sCoverBlob||sColor!==(privOf(me).profileColor||'#00a844')){
    let coverUrl=privOf(me).coverUrl||'';
    if(sCoverBlob){const u=await uploadPhoto(sCoverBlob,'cover-');if(u)coverUrl=u}
    const cur=settings();cur.privacy.coverUrl=coverUrl;cur.privacy.profileColor=sColor;
    await saveSettings(cur);
   }
   await sb.from('rooms').upsert({id:cityRoomId(city),title:city+' Room',kind:'city'});
   await loadAll();toast(cityChanged?` Ab tum ${city} Room mein ho`:'Profile save ho gayi');
   view=null;tab='settings';render()}}
}
/* v67 wallpaper: poori photo FIXED (scroll par upar-neeche nahi jati),
   crop screen drag/pinch ke saath, aur mazay walay scene/pattern designs.
   Home (#app) aur chat (.msgs) dono ke peeche ek fixed layer (body::before) */
const wpSvg=s=>`url('data:image/svg+xml,${encodeURIComponent(s).replace(/'/g,'%27')}')`;
const wpScene=(inner,fb)=>`${wpSvg(`<svg xmlns='http://www.w3.org/2000/svg' width='400' height='800' viewBox='0 0 400 800'>${inner}</svg>`)} center/cover no-repeat,${fb}`;
const wpPat=(inner,w,h,fb)=>`${wpSvg(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>${inner}</svg>`)} 0 0/${w}px ${h}px repeat,${fb}`;
const wpStars=(n,c)=>Array.from({length:n},(_,i)=>`<circle cx='${(i*67)%400}' cy='${(i*113)%560}' r='${1+(i%3)*.7}' fill='${c}' opacity='${.45+(i%5)*.12}'/>`).join('');
const WALLPAPERS=[
 ['rainbow','Rainbow ',wpScene(`<defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#19b5ff'/><stop offset='.55' stop-color='#7ee0ff'/><stop offset='1' stop-color='#fff3b0'/></linearGradient></defs><rect width='400' height='800' fill='url(#g)'/><circle cx='330' cy='105' r='48' fill='#fff176'/><circle cx='330' cy='105' r='68' fill='#ffee58' opacity='.45'/><g fill='none' stroke-width='22'><path d='M-30 620A260 260 0 0 1 430 620' stroke='#ff5252'/><path d='M-8 620A238 238 0 0 1 408 620' stroke='#ff9800'/><path d='M14 620A216 216 0 0 1 386 620' stroke='#ffee58'/><path d='M36 620A194 194 0 0 1 364 620' stroke='#69f0ae'/><path d='M58 620A172 172 0 0 1 342 620' stroke='#40c4ff'/><path d='M80 620A150 150 0 0 1 320 620' stroke='#b388ff'/></g><g fill='#ffffff'><ellipse cx='55' cy='625' rx='72' ry='34'/><ellipse cx='350' cy='625' rx='78' ry='36'/><ellipse cx='90' cy='180' rx='62' ry='26'/><ellipse cx='300' cy='250' rx='54' ry='22'/></g><path d='M0 800L0 720Q120 675 230 720T400 705L400 800Z' fill='#26c46a'/>`,'linear-gradient(180deg,#19b5ff,#fff3b0)')],
 ['candy','Candy ',wpPat(`<g><circle cx='48' cy='52' r='30' fill='#ff5c9e'/><path d='M48 24a28 28 0 0 1 24 42A28 28 0 0 1 30 76 28 28 0 0 1 48 24' fill='none' stroke='#ffffff' stroke-width='8'/><rect x='44' y='80' width='8' height='38' rx='4' fill='#fff'/><circle cx='145' cy='140' r='24' fill='#7c4dff'/><path d='M145 118a22 22 0 0 1 19 33A22 22 0 0 1 130 159 22 22 0 0 1 145 118' fill='none' stroke='#ffd54f' stroke-width='7'/><circle cx='160' cy='38' r='7' fill='#ffd54f'/><circle cx='28' cy='150' r='6' fill='#4dd0e1'/><path d='M95 92l4 11 11 4-11 4-4 11-4-11-11-4 11-4z' fill='#fff176'/></g>`,190,190,'linear-gradient(150deg,#ff8ac2,#8e6bff)')],
 ['sky','Neela Aasmaan ',wpScene(`<defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#0ea5e9'/><stop offset='.6' stop-color='#7dd3fc'/><stop offset='1' stop-color='#e0f7ff'/></linearGradient></defs><rect width='400' height='800' fill='url(#g)'/><circle cx='72' cy='110' r='46' fill='#fff59d'/><circle cx='72' cy='110' r='66' fill='#fff59d' opacity='.4'/><g fill='#ffffff'><ellipse cx='250' cy='170' rx='82' ry='34'/><ellipse cx='105' cy='300' rx='70' ry='30'/><ellipse cx='315' cy='430' rx='88' ry='36'/><ellipse cx='80' cy='560' rx='76' ry='32'/></g><path d='M150 220q12-14 26 0M205 200q10-12 22 0' stroke='#075985' stroke-width='4' fill='none' stroke-linecap='round'/><path d='M0 800L0 715Q110 665 220 715T400 700L400 800Z' fill='#22c55e'/>`,'linear-gradient(180deg,#0ea5e9,#e0f7ff)')],
 ['mint','Mint Fresh ',wpPat(`<g><path d='M48 18Q92 52 64 108Q18 78 48 18z' fill='#00c853'/><path d='M48 24Q56 64 62 102' stroke='#e8fff1' stroke-width='4' fill='none'/><path d='M145 105Q185 135 162 185Q120 158 145 105z' fill='#00bfa5'/><circle cx='158' cy='42' r='16' fill='#fff176'/><circle cx='30' cy='158' r='10' fill='#ff8ac2'/><path d='M102 62l3.5 10 10 3.5-10 3.5L102 89l-3.5-10-10-3.5 10-3.5z' fill='#ffffff'/></g>`,195,205,'linear-gradient(160deg,#a7f3d0,#34d399)')],
 ['peach','Peach Party ',wpPat(`<g><circle cx='52' cy='58' r='34' fill='#ffb08a'/><circle cx='40' cy='46' r='20' fill='#ffd0ae'/><path d='M52 26q18-20 36-8q-12 20-36 8z' fill='#22c55e'/><circle cx='148' cy='145' r='27' fill='#ff8fab'/><circle cx='138' cy='135' r='15' fill='#ffc2d4'/><path d='M148 120q15-17 31-7q-10 17-31 7z' fill='#16a34a'/><circle cx='165' cy='40' r='6' fill='#ffffff'/><circle cx='28' cy='155' r='5' fill='#fff3b0'/></g>`,190,190,'linear-gradient(150deg,#ffe0c7,#ff9eb5)')],
 ['doodle','Doodle ',wpPat(`<g fill='none' stroke='#ffffff' stroke-opacity='.13' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M38 52S24 43 21 35a8 8 0 0 1 17-3 8 8 0 0 1 17 3c-3 8-17 17-17 17z'/><path d='M150 34l4 8 9 1-6.5 6 1.5 9-8-4.5-8 4.5 1.5-9L137 43l9-1z'/><path d='M196 110l-22 11 8 3 3 8z'/><circle cx='64' cy='148' r='13'/><path d='M128 178q18-20 38-6' stroke-dasharray='4 6'/><path d='M34 206h34M38 206l-3-16 9 7 5-11 5 11 9-7-3 16'/></g>`,240,240,'linear-gradient(180deg,#0d1b24,#0b141a)')],
 ['sunset','Sunset ',wpScene(`<defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#2b1055'/><stop offset='.45' stop-color='#93305e'/><stop offset='.72' stop-color='#e0653a'/><stop offset='1' stop-color='#f7b267'/></linearGradient></defs><rect width='400' height='800' fill='url(#g)'/><circle cx='200' cy='520' r='86' fill='#ffd97a'/><circle cx='200' cy='520' r='112' fill='#ffb35c' opacity='.35'/><path d='M60 210q10-12 22 0M92 196q9-10 19 0M300 170q10-12 22 0' stroke='#2b1055' stroke-width='4' fill='none' stroke-linecap='round'/><path d='M0 800L0 620L110 520L190 610L270 505L400 630L400 800Z' fill='#3a1745'/><path d='M0 800L0 700L130 615L230 695L320 620L400 700L400 800Z' fill='#1d0b2e'/>`,'linear-gradient(180deg,#93305e,#e0653a)')],
 ['ocean','Ocean ',wpScene(`<defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#0a4d7a'/><stop offset='.55' stop-color='#063a63'/><stop offset='1' stop-color='#03223e'/></linearGradient></defs><rect width='400' height='800' fill='url(#g)'/><circle cx='318' cy='120' r='42' fill='#eaf6ff'/><circle cx='300' cy='108' r='38' fill='#0a4d7a'/>${wpStars(26,'#cfeaff')}<path d='M0 470Q100 420 200 470T400 470L400 800L0 800Z' fill='#0a6ea8' opacity='.55'/><path d='M0 560Q100 505 200 560T400 560L400 800L0 800Z' fill='#085a8c' opacity='.7'/><path d='M0 660Q100 605 200 660T400 660L400 800L0 800Z' fill='#053d63'/><path d='M0 470Q100 420 200 470T400 470' stroke='#bfe9ff' stroke-width='5' fill='none' opacity='.8'/><path d='M0 560Q100 505 200 560T400 560' stroke='#8fd4ff' stroke-width='4' fill='none' opacity='.6'/>`,'linear-gradient(180deg,#0a4d7a,#03223e)')],
 ['forest','Forest ',wpScene(`<defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#0d3b2e'/><stop offset='1' stop-color='#04170f'/></linearGradient></defs><rect width='400' height='800' fill='url(#g)'/><circle cx='80' cy='110' r='38' fill='#f4ffd8'/><circle cx='64' cy='98' r='34' fill='#0d3b2e'/>${wpStars(30,'#d8ffd8')}${[20,90,160,235,310,365].map((x,i)=>`<g fill='${i%2?'#0a5c3a':'#083f28'}'><path d='M${x} ${470+(i%3)*40}l34-110 34 110z'/><path d='M${x+6} ${400+(i%3)*40}l28-90 28 90z'/><rect x='${x+28}' y='${470+(i%3)*40}' width='12' height='34' fill='#3a2412'/></g>`).join('')}<path d='M0 800L0 690Q200 640 400 690L400 800Z' fill='#03120b'/>`,'linear-gradient(180deg,#0d3b2e,#04170f)')],
 ['night','Raat ',wpScene(`<defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#101a4d'/><stop offset='1' stop-color='#02040f'/></linearGradient></defs><rect width='400' height='800' fill='url(#g)'/>${wpStars(70,'#ffffff')}<circle cx='300' cy='150' r='52' fill='#fff3c4'/><circle cx='276' cy='134' r='48' fill='#101a4d'/><path d='M0 800L0 660Q120 600 220 660T400 640L400 800Z' fill='#0a1030'/><path d='M0 800L0 730Q160 680 400 735L400 800Z' fill='#05081c'/>`,'linear-gradient(180deg,#101a4d,#02040f)')],
 ['hearts','Hearts ',wpPat(`<g fill='#ff5c8a'><path d='M40 58S18 42 15 30a11 11 0 0 1 25-4 11 11 0 0 1 25 4c-3 12-25 28-25 28z' opacity='.85'/><path d='M140 130s-16-12-18-21a9 9 0 0 1 20-3 9 9 0 0 1 20 3c-2 9-20 21-20 21z' fill='#ff8fab' opacity='.8'/><path d='M70 168s-11-8-12-15a7 7 0 0 1 15-2 7 7 0 0 1 15 2c-1 7-15 15-15 15z' fill='#ffc2d4' opacity='.75'/><circle cx='160' cy='40' r='4' fill='#ffd6e0'/><circle cx='30' cy='120' r='3' fill='#ffd6e0'/></g>`,190,190,'linear-gradient(180deg,#3d1230,#1c0818)')],
 ['rose','Rose ',wpPat(`<g><circle cx='45' cy='45' r='26' fill='#c2185b'/><circle cx='45' cy='45' r='17' fill='#e91e63'/><circle cx='45' cy='45' r='9' fill='#f48fb1'/><path d='M45 45m-6 0a6 6 0 1 1 6 6 5 5 0 1 1-5-5' stroke='#880e4f' stroke-width='2.5' fill='none'/><circle cx='140' cy='130' r='20' fill='#ad1457'/><circle cx='140' cy='130' r='12' fill='#ec407a'/><circle cx='140' cy='130' r='6' fill='#f8bbd0'/><path d='M85 90q22-16 34 2q-20 14-34-2z' fill='#2e7d32'/><path d='M20 150q20-12 30 2q-18 12-30-2z' fill='#388e3c'/></g>`,185,185,'linear-gradient(180deg,#33101f,#1a0710)')],
 ['purple','Galaxy ',wpScene(`<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#2a0a4a'/><stop offset='1' stop-color='#0d0524'/></linearGradient></defs><rect width='400' height='800' fill='url(#g)'/>${wpStars(80,'#e6ccff')}<circle cx='110' cy='210' r='58' fill='#8e44ec'/><circle cx='92' cy='192' r='14' fill='#a86ef0'/><circle cx='130' cy='232' r='10' fill='#7a2fd0'/><ellipse cx='110' cy='214' rx='104' ry='24' fill='none' stroke='#d9b3ff' stroke-width='9' opacity='.75' transform='rotate(-14 110 214)'/><circle cx='320' cy='480' r='34' fill='#ff8fab'/><circle cx='70' cy='620' r='22' fill='#4dd0e1'/><path d='M250 120l70 44M300 96l52 32' stroke='#ffffff' stroke-width='4' stroke-linecap='round' opacity='.85'/>`,'linear-gradient(180deg,#2a0a4a,#0d0524)')],
 ['gold','Gold ',wpPat(`<g fill='#ffd54f'><path d='M45 18l6 18 18 6-18 6-6 18-6-18-18-6 18-6z'/><path d='M140 105l4.5 13 13 4.5-13 4.5L140 140l-4.5-13-13-4.5 13-4.5z' fill='#ffecb3'/><path d='M70 150l3.5 10 10 3.5-10 3.5L70 177l-3.5-10-10-3.5 10-3.5z' fill='#ffb300'/><circle cx='165' cy='45' r='4'/><circle cx='25' cy='105' r='3' fill='#ffecb3'/><circle cx='110' cy='175' r='3.5'/></g>`,190,190,'linear-gradient(180deg,#33240a,#171004)')],
 ['green','Leaves ',wpPat(`<g fill='#2ecc71'><path d='M45 15Q85 45 60 95Q20 70 45 15z' opacity='.8'/><path d='M45 20Q52 55 58 90' stroke='#0a5c34' stroke-width='3' fill='none'/><path d='M140 105Q175 130 155 172Q120 150 140 105z' fill='#27ae60' opacity='.75'/><path d='M30 140Q58 158 44 192Q16 174 30 140z' fill='#82e0aa' opacity='.7'/></g>`,195,205,'linear-gradient(180deg,#06301e,#03170f)')],
 ['blue','Bubbles ',wpPat(`<g fill='none' stroke='#8fd4ff'><circle cx='45' cy='50' r='30' stroke-width='3' opacity='.8'/><circle cx='35' cy='40' r='8' fill='#cfeaff' stroke='none' opacity='.9'/><circle cx='140' cy='125' r='22' stroke-width='3' opacity='.7'/><circle cx='133' cy='117' r='6' fill='#cfeaff' stroke='none'/><circle cx='70' cy='165' r='15' stroke-width='2.5' opacity='.6'/><circle cx='165' cy='35' r='12' stroke-width='2.5' opacity='.65'/></g>`,195,195,'linear-gradient(180deg,#063a63,#02182e)')],
 ['teal','Waves ',wpPat(`<g fill='none' stroke='#2ee6c8' stroke-width='5' stroke-linecap='round'><path d='M-10 45Q40 15 90 45T190 45' opacity='.85'/><path d='M-10 95Q40 65 90 95T190 95' stroke='#00bfa5' opacity='.7'/><path d='M-10 145Q40 115 90 145T190 145' opacity='.55'/></g>`,180,170,'linear-gradient(180deg,#06303a,#02181e)')],
 ['dots','Confetti ',wpPat(`<g><circle cx='30' cy='35' r='6' fill='#ff5c8a'/><rect x='90' y='20' width='14' height='6' rx='3' fill='#ffd54f' transform='rotate(30 97 23)'/><circle cx='155' cy='60' r='5' fill='#4dd0e1'/><rect x='45' y='95' width='14' height='6' rx='3' fill='#82e0aa' transform='rotate(-25 52 98)'/><circle cx='120' cy='130' r='6' fill='#b388ff'/><rect x='160' y='150' width='14' height='6' rx='3' fill='#ff8a65' transform='rotate(40 167 153)'/><circle cx='35' cy='165' r='5' fill='#ffd54f'/><path d='M85 70q10-14 22-4' stroke='#ff8fab' stroke-width='4' fill='none' stroke-linecap='round'/></g>`,190,190,'linear-gradient(180deg,#141433,#0a0a24)')],
 ['plain','Saada ',wpScene(`<defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#16283a'/><stop offset='1' stop-color='#0b141a'/></linearGradient></defs><rect width='400' height='800' fill='url(#g)'/>${wpStars(22,'#9db4cc')}<circle cx='322' cy='118' r='36' fill='#e8f1f8'/><circle cx='306' cy='106' r='32' fill='#16283a'/>`,'linear-gradient(180deg,#16283a,#0b141a)')],
];
function wpPhotoKey(t){return 'gupshup_wallpaper_photo_'+(t||'chat')+'_'+(me?.id||'guest')}
function wpOldPhotoKey(){return 'gupshup_wallpaper_photo_'+(me?.id||'guest')}
function wpPhoto(t){try{return localStorage.getItem(wpPhotoKey(t))||localStorage.getItem(wpOldPhotoKey())||''}catch(e){return ''}}
/* v68: Home aur Chat ke wallpaper bilkul alag. Purani ek-wali setting
   dono mein copy ho jati hai, lekin dim kam (roshan) kar diya hai. */
function wpCfg(t){
 const c=settings().chats;
 const id=(t==='home'?c.homeWallpaper:c.chatWallpaper)??c.wallpaper??'doodle';
 let dim=(t==='home'?c.homeWpDim:c.chatWpDim);
 if(dim==null)dim=Math.min(c.wpDim??15,20);
 return{id,dim};
}
async function setWallpaper(id,t){
 const cur=settings();
 if(t==='home')cur.chats.homeWallpaper=id;else cur.chats.chatWallpaper=id;
 const _wpOk=await saveSettings(cur);applyLook();
}
function syncWpScreen(){
 const chat=view&&['chat','group','room'].includes(view.kind);
 document.body.dataset.screen=chat?'chat':'home';
}
function wallpaperSheet(target){
 const t=target==='home'?'home':'chat';
 const cfg=wpCfg(t),photo=wpPhoto(t),dim=cfg.dim;
 const lbl=t==='home'?' Home screen wallpaper':' Chat wallpaper';
 sheet(`<h3> Wallpaper</h3>
 <div class="wptabs">
  <button class="${t==='home'?'on':''}" id="wpTabHome"> Home screen</button>
  <button class="${t==='chat'?'on':''}" id="wpTabChat"> Chat screen</button>
 </div>
 <p class="small muted" style="margin:0 0 12px"><b>${lbl}</b> alag set hoga, dusri screen wala nahi badlega. Photo poori screen par fixed lagegi, scroll par nahi hilegi. Apni photo sirf is phone par rehti hai — dusre phone par design lagega.</p>
 <button class="wpphotobtn ${cfg.id==='photo'?'on':''}" id="wpMine" style="${photo?`background-image:linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)),url(${photo})`:''}">
  <span class="wpphotobtn-ic">${ic('camera',24)}</span>
  <span class="wpphotobtn-tx"><b>${photo?'Meri photo lagi hui hai':'Apni photo lagao'}</b>
  <small>${photo?'Photo badalne ke liye dabao, phir crop karke Done aur Save karo':'Gallery se koi bhi photo chuno, crop karo, Done phir Save dabao'}</small></span>
  ${cfg.id==='photo'?'<span class="wpphotobtn-tick"></span>':''}</button>
 <div class="wpgrid">
  ${WALLPAPERS.map(([id,l,bg])=>`<button class="wptile ${cfg.id===id?'on':''}" data-wp="${id}" style="background:${bg}"><span>${l}</span></button>`).join('')}
 </div>
 <input type="file" id="wpFile" accept="image/*,.heic,.heif" hidden>
 <div class="field" style="margin-top:14px"><label> Kitna gehra (dim) ho — kam rakho ge to design roshan aur mazay wala lagega</label>
 <input id="wpDim" type="range" min="0" max="80" step="5" value="${dim}" style="width:100%"></div>
 ${photo?`<button class="btn ghost" id="wpRecrop"> Crop badlo</button>
 <button class="btn ghost" id="wpChange" style="margin-top:8px"> Photo badlo</button>
 <button class="btn danger" id="wpRemove" style="margin-top:8px"> Is screen ki photo hatao</button>`:''}
 <button class="btn ghost" id="wpClose" style="margin-top:8px">Band Karo</button>`,()=>{
  $('#wpTabHome').onclick=()=>wallpaperSheet('home');
  $('#wpTabChat').onclick=()=>wallpaperSheet('chat');
  const pick=()=>$('#wpFile').click();
  $('#wpMine').onclick=pick;
  const ch=$('#wpChange');if(ch)ch.onclick=pick;
  const rm=$('#wpRemove');if(rm)rm.onclick=async()=>{
   try{localStorage.removeItem(wpPhotoKey(t));
    /* purani shared photo sirf tab hatao jab dusri screen use na kar rahi ho */
    const other=t==='home'?'chat':'home';
    if(wpCfg(other).id!=='photo'||localStorage.getItem(wpPhotoKey(other)))
     localStorage.removeItem(wpOldPhotoKey());
   }catch(e){}
   const wasPhoto=wpCfg(t).id==='photo';
   if(wasPhoto)await setWallpaper('rainbow',t);else applyLook();
   wallpaperSheet(t);
   toast(wasPhoto?'Photo hata di, Rainbow design lag gaya ':'Photo hata di ')};
  document.querySelectorAll('[data-wp]').forEach(b=>b.onclick=async()=>{
   await setWallpaper(b.dataset.wp,t);wallpaperSheet(t);toast(lbl+' lag gaya ')});
  const setDim=(v,save)=>{const c=settings();
   if(t==='home')c.chats.homeWpDim=v;else c.chats.chatWpDim=v;
   if(me)me.settings={...me.settings,chats:c.chats};applyLook();
   if(save)saveSettings(c)};
  $('#wpDim').oninput=e=>setDim(+e.target.value,false);
  $('#wpDim').onchange=e=>setDim(+e.target.value,true);
  $('#wpClose').onclick=closeSheet;
  const applyCropped=async dataUrl=>{
   try{localStorage.setItem(wpPhotoKey(t),dataUrl)}
   catch(err){return toast('Photo save nahi hui, chhoti photo try karo')}
   await setWallpaper('photo',t);wallpaperSheet(t);
   toast(lbl+' par photo poori screen par lag gayi ')};
  const rc=$('#wpRecrop');if(rc)rc.onclick=async()=>{
   try{const b=await (await fetch(photo)).blob();
    const out=await wallpaperCrop(new File([b],'wallpaper.jpg',{type:b.type||'image/jpeg'}),lbl);
    if(out)await applyCropped(out)}catch(e){toast('Crop nahi khula, photo dobara chuno')}};
  $('#wpFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
   if(f.type&&!f.type.startsWith('image/')&&!/heic|heif/i.test(f.name||''))
    return toast('Ye photo nahi hai. Gallery se koi photo chuno');
   if(await mediaBlocked(f,false))return toast(' Ye photo nahi laga sakte');
   const out=await wallpaperCrop(f,lbl);
   if(out)await applyCropped(out)};
 });
}
function wpBg(t){
 const cfg=wpCfg(t),photo=wpPhoto(t);
 const id=(cfg.id==='photo'&&!photo)?'rainbow':cfg.id;
 const dim=Math.max(0,Math.min(.8,(cfg.dim??15)/100));
 if(id==='photo')
  return `linear-gradient(rgba(2,10,18,${dim}),rgba(2,10,18,${dim})),url("${photo}") center/cover no-repeat`;
 const w=WALLPAPERS.find(x=>x[0]===id)||WALLPAPERS[0];
 const d2=(dim*.65).toFixed(3); /* designs par dim asal mehsoos ho */
 return `linear-gradient(rgba(2,10,18,${d2}),rgba(2,10,18,${d2})),${w[2]}`;
}
function applyLook(){
 const c=settings().chats;
 document.body.dataset.theme=c.theme||'dark';
 document.body.dataset.wallpaper=wpCfg('chat').id;
 document.body.dataset.homeWallpaper=wpCfg('home').id;
 const _wh=wpBg('home'),_wc=wpBg('chat');
 if(window._wpHome!==_wh){window._wpHome=_wh;
  document.documentElement.style.setProperty('--wpbg-home',_wh);
  document.documentElement.style.setProperty('--wpbg',_wh)}
 if(window._wpChat!==_wc){window._wpChat=_wc;
  document.documentElement.style.setProperty('--wpbg-chat',_wc)}
 syncWpScreen();
 document.body.classList.toggle('reduce-motion',!!c.reduceMotion);
 document.body.style.fontSize=c.fontSize==='small'?'14px':c.fontSize==='large'?'17px':'15px';
 document.documentElement.style.setProperty('--chatfont',c.fontSize==='small'?'14px':c.fontSize==='large'?'18px':'16px');
}
/* v67 wallpaper crop: poori phone screen jitna frame, drag/pinch/zoom,
   upar chat bubbles preview taake pata chale asal mein kaisa lagega */
async function wallpaperCrop(file,lbl){
 let bmp;
 try{bmp=await loadCropImage(file)}catch(e){
  toast(/heic|heif/i.test(file.name||'')||/heic|heif/i.test(file.type||'')
   ?'Ye HEIC photo is phone par nahi khulti. Gallery mein screenshot le kar woh photo lagao, ya JPG/PNG wali chuno'
   :'Ye photo nahi khuli. Dusri photo try karo, JPG ya PNG wali');return null}
 const iw=bmp.width,ih=bmp.height;
 if(!iw||!ih){toast('Ye photo nahi khuli. Dusri photo try karo');return null}
 return await new Promise(resolve=>{
  let W=Math.min(window.innerWidth-32,400);
  let H=Math.min(window.innerHeight-270,W*2.05);
  H=Math.max(320,H);W=Math.min(W,H/1.55);
  let minScale=Math.max(W/iw,H/ih);
  const st={scale:minScale,ox:0,oy:0,rot:0};
  const wrap=document.createElement('div');wrap.className='cropwrap wpcrop';
  wrap.innerHTML=`<div class="crophead"><button class="cropbtn ghost" id="wpCropCancel"> Cancel</button>
   <div class="croptitle" id="wpCropTitle">Photo Crop Karo</div>
   <button class="cropbtn" id="wpCropDone">Done </button></div>
   <div class="wpstage" style="width:${W}px;height:${H}px">
    <canvas id="wpCropCv"></canvas>
    <img id="wpCropPrevImg" alt="" hidden>
    <div class="wpprev">
     <span class="wpdate">Aaj</span>
     <span class="wpbub them">Assalam o Alaikum! </span>
     <span class="wpbub me">Walaikum Assalam, kaisay ho?</span>
     <span class="wpbub them">Wallpaper bohat acha lag raha hai </span>
    </div>
   </div>
   <p class="crophint" id="wpCropHint">Ungli se photo hilao · do ungliyon se bara/chota karo<br>Jitna hissa frame mein hai wohi wallpaper lagega. Phir Done dabao</p>
   <div class="cropctl" id="wpCropCtl"><span></span>
    <input type="range" id="wpCropZoom" min="100" max="400" value="100">
    <button class="croprot" id="wpCropRot" aria-label="Photo ghumao">⟳</button></div>
   <div class="wpsavebar" id="wpSaveBar" hidden>
    <button class="cropbtn ghost" id="wpCropBack">← Wapas crop karo</button>
    <button class="cropbtn wpsavebtn" id="wpCropSave"> Save — Photo Lagao</button>
   </div>`;
  document.body.append(wrap);
  const cv=wrap.querySelector('#wpCropCv'),ctx=cv.getContext('2d');
  const dpr=Math.min(2,window.devicePixelRatio||1);
  cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';
  const zoom=wrap.querySelector('#wpCropZoom');
  function clamp(){
   const rot=((st.rot%180)+180)%180===90;
   const w=(rot?ih:iw)*st.scale,h=(rot?iw:ih)*st.scale;
   const mx=Math.max(0,(w-W)/2),my=Math.max(0,(h-H)/2);
   st.ox=Math.min(mx,Math.max(-mx,st.ox));
   st.oy=Math.min(my,Math.max(-my,st.oy));
  }
  function drawInto(c,outW,outH){
   const k=outW/W;
   c.save();c.fillStyle='#0b141a';c.fillRect(0,0,outW,outH);
   c.translate(outW/2+st.ox*k,outH/2+st.oy*k);
   c.rotate(st.rot*Math.PI/180);c.scale(st.scale*k,st.scale*k);
   c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
   c.drawImage(bmp,-iw/2,-ih/2,iw,ih);c.restore();
  }
  function draw(){clamp();ctx.setTransform(1,0,0,1,0,0);
   drawInto(ctx,W*dpr,H*dpr);zoom.value=Math.round(st.scale/minScale*100)}
  function zoomAt(cx,cy,ns){
   ns=Math.min(minScale*4,Math.max(minScale,ns));
   const r=ns/st.scale;
   st.ox=cx-(cx-st.ox)*r;st.oy=cy-(cy-st.oy)*r;st.scale=ns;draw();
  }
  const pointers=new Map();let pinchD=0,pinchMid=null;
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);
   pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
   if(pointers.size===2){const p=[...pointers.values()];
    pinchD=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);
    pinchMid={x:(p[0].x+p[1].x)/2,y:(p[0].y+p[1].y)/2}}});
  cv.addEventListener('pointermove',e=>{
   if(!pointers.has(e.pointerId))return;
   const old=pointers.get(e.pointerId);
   pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
   if(pointers.size===1){st.ox+=e.clientX-old.x;st.oy+=e.clientY-old.y;draw()}
   else if(pointers.size===2){const p=[...pointers.values()];
    const d=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);
    const mid={x:(p[0].x+p[1].x)/2,y:(p[0].y+p[1].y)/2};
    const rect=cv.getBoundingClientRect();
    if(pinchD>0)zoomAt(mid.x-rect.left-W/2,mid.y-rect.top-H/2,st.scale*d/pinchD);
    if(pinchMid){st.ox+=mid.x-pinchMid.x;st.oy+=mid.y-pinchMid.y;draw()}
    pinchD=d;pinchMid=mid}});
  const endP=e=>{pointers.delete(e.pointerId);
   if(pointers.size<2){pinchD=0;pinchMid=null}};
  cv.addEventListener('pointerup',endP);
  cv.addEventListener('pointercancel',endP);
  cv.addEventListener('wheel',e=>{e.preventDefault();
   const rect=cv.getBoundingClientRect();
   zoomAt(e.clientX-rect.left-W/2,e.clientY-rect.top-H/2,
    st.scale*(e.deltaY<0?1.08:0.92))},{passive:false});
  zoom.oninput=()=>zoomAt(0,0,minScale*zoom.value/100);
  wrap.querySelector('#wpCropRot').onclick=()=>{
   st.rot=(st.rot+90)%360;
   const rot=((st.rot%180)+180)%180===90;
   minScale=Math.max(W/(rot?ih:iw),H/(rot?iw:ih));
   if(st.scale<minScale)st.scale=minScale;
   draw()};
  function close(val){wrap.remove();document.removeEventListener('keydown',onKey);
   if(bmp.close)bmp.close();resolve(val)}
  function onKey(e){if(e.key==='Escape')close(null)}
  document.addEventListener('keydown',onKey);
  const q=s=>wrap.querySelector(s);
  let pendingUrl=null;
  q('#wpCropCancel').onclick=()=>close(null);
  q('#wpCropDone').onclick=()=>{
   const out=document.createElement('canvas');
   out.width=900;out.height=Math.round(900*H/W);
   drawInto(out.getContext('2d'),out.width,out.height);
   pendingUrl=out.toDataURL('image/jpeg',.85);
   const img=q('#wpCropPrevImg');img.src=pendingUrl;img.hidden=false;
   cv.style.visibility='hidden';
   q('#wpCropTitle').textContent='Aisa lagega';
   q('#wpCropHint').innerHTML=`Ye photo <b>${esc(lbl||'wallpaper')}</b> par aisi lagegi.<br>Theek hai to Save dabao, warna wapas crop karo`;
   q('#wpCropCtl').hidden=true;
   q('#wpCropDone').hidden=true;
   q('#wpSaveBar').hidden=false};
  q('#wpCropBack').onclick=()=>{
   q('#wpCropPrevImg').hidden=true;cv.style.visibility='';
   q('#wpCropTitle').textContent='Photo Crop Karo';
   q('#wpCropHint').innerHTML='Ungli se photo hilao · do ungliyon se bara/chota karo<br>Jitna hissa frame mein hai wohi wallpaper lagega. Phir Done dabao';
   q('#wpCropCtl').hidden=false;
   q('#wpCropDone').hidden=false;
   q('#wpSaveBar').hidden=true;draw()};
  q('#wpCropSave').onclick=()=>close(pendingUrl);
  draw();
 });
}
function sheet(html,onReady){closeSheet();const m=document.createElement('div');m.className='modal';m.id='modal';
 m.innerHTML=`<div class="sheet">${html}</div>`;document.body.append(m);
 m.onclick=e=>{if(e.target===m)closeSheet()};if(onReady)onReady()}
function closeSheet(){$('#modal')?.remove()}
/* v96: Friend requests — Snapchat jaisa poora saaf page */
let reqDone={};
function requestsPage(){
 view={kind:'requests'};
 const sent=allFriendships.filter(f=>f.status==='pending'&&f.requester===me.id);
 const incoming=[...requests,...allFriendships.filter(f=>reqDone[f.id]&&f.addressee===me.id&&!requests.some(r=>r.id===f.id))];
 const rowIn=r=>{const p=profiles[r.requester];if(!p)return '';
  const done=reqDone[r.id];
  return `<div class="reqrow">
   <button class="reqmain" data-requser="${r.requester}">${av(p,'reqav')}
    <span class="grow"><span class="reqname">${esc(p.name||'')}</span>
    <span class="reqsub">@${esc(p.username||'')}${p.city?' · '+esc(p.city):''} · ${agoRoman(r.created_at)}</span></span></button>
   ${done==='acc'?`<button class="reqbtn chat" data-reqchat="${r.requester}">Chat</button>`
    :done==='rej'?`<span class="reqdone">Reject kar di</span>`
    :`<span class="reqpair"><button class="reqbtn acc" data-acc="${r.id}">Accept</button>
      <button class="reqbtn rej" data-rej="${r.id}">Reject</button></span>`}
  </div>`};
 const rowOut=f=>{const p=profiles[f.addressee];if(!p)return '';
  return `<div class="reqrow">
   <button class="reqmain" data-requser="${f.addressee}">${av(p,'reqav')}
    <span class="grow"><span class="reqname">${esc(p.name||'')}</span>
    <span class="reqsub">@${esc(p.username||'')}${p.city?' · '+esc(p.city):''} · ${agoRoman(f.created_at)}</span></span></button>
   <button class="reqbtn rej" data-reqcancel="${f.id}">Cancel</button>
  </div>`};
 app.innerHTML=`<div class="chathead"><button class="iconbtn" id="backBtn">${ic('back',23)}</button>
  <div class="grow" style="padding-left:4px"><div class="nm">Friend requests</div>
  <div class="sub">${requests.length?requests.length+' nayi request aayi hai':'Koi nayi request nahi'}</div></div>
  ${requests.length?`<span class="badge reqbadge big">${requests.length}</span>`:''}</div>
  <div class="main">
  <div class="secttl">Aayi hui requests${requests.length?' ('+requests.length+')':''}</div>
  ${incoming.length?incoming.map(rowIn).join('')
   :'<div class="empty" style="padding:26px">Koi nayi request nahi hai</div>'}
  ${sent.length?`<div class="secttl">Bheji hui requests (${sent.length})</div>${sent.map(rowOut).join('')}`:''}
  </div>`;
 $('#backBtn').onclick=()=>{view=null;tab='chats';render()};
 document.querySelectorAll('[data-requser]').forEach(b=>b.onclick=()=>
  openCreatorProfile(b.dataset.requser,{fromRequests:true}));
 document.querySelectorAll('[data-reqchat]').forEach(b=>b.onclick=()=>openChat(b.dataset.reqchat));
 document.querySelectorAll('[data-acc]').forEach(b=>b.onclick=async()=>{
  b.disabled=true;
  await sb.from('friendships').update({status:'accepted'}).eq('id',b.dataset.acc);
  reqDone[b.dataset.acc]='acc';await loadAll();requestsPage()});
 document.querySelectorAll('[data-rej]').forEach(b=>b.onclick=async()=>{
  b.disabled=true;
  await sb.from('friendships').update({status:'rejected'}).eq('id',b.dataset.rej);
  reqDone[b.dataset.rej]='rej';await loadAll();requestsPage()});
 document.querySelectorAll('[data-reqcancel]').forEach(b=>b.onclick=async()=>{
  b.disabled=true;
  await sb.from('friendships').delete().eq('id',b.dataset.reqcancel);
  await loadAll();requestsPage()});
}
function requestsSheet(){requestsPage()}
/* ---------- chat screens ---------- */
async function openChat(otherId){
 let cid=Object.keys(convs).find(c=>convs[c].includes(me.id)&&convs[c].includes(otherId));
 if(!cid){cid=crypto.randomUUID();const{error}=await sb.from('conversations').insert({id:cid});
  if(error)return toast(error.message);
  const{error:memErr}=await sb.from('conversation_members').insert([{conversation_id:cid,user_id:me.id},{conversation_id:cid,user_id:otherId}]);
  if(memErr)return toast('Chat nahi khuli, dobara try karo');
  await loadAll()}
 view={kind:'chat',id:cid,other:otherId,title:profiles[otherId]?.name||'Chat'};renderView();
}
function chatSubText(){
 const v=view;if(!v)return '';
 if(v.kind==='chat'){const p=profiles[v.other];
  const stk=streakOf(v.other),sfx=stk.count?' · '+(stk.count>=100?'💎':stk.count>=30?'👑':'🔥')+' '+stk.count+' '+(LANG==='ur'?'din ki streak':'day streak')+(stk.atRisk?' ⏳':'')
   :' · 🔥 '+(stk.todayMine&&!stk.todayTheirs?(LANG==='ur'?'streak: dost ke jawab ka intezar':'streak: waiting for their reply')
    :stk.todayTheirs&&!stk.todayMine?(LANG==='ur'?'streak: jawab do, pakki ho jayegi':'streak: reply to lock it in')
    :(LANG==='ur'?'streak shuru karo — aaj dono baat karo':'start a streak — both chat today'));
  if(online(v.other))return 'Online ●'+sfx;
  if(p?.last_seen&&canSee(p,'online')){const d=new Date(p.last_seen);return 'last seen '+(d.toDateString()===new Date().toDateString()?(LANG==='ur'?'aaj ':'today ')+time(p.last_seen):listTime(p.last_seen)+' '+time(p.last_seen))+sfx}
  return '@'+(p?.username||'')+sfx}
 if(v.kind==='group'){const mem=(groupMembers[v.id]||[]).map(m=>profiles[m.user_id]?.name.split(' ')[0]).filter(Boolean);
  return mem.slice(0,4).join(', ')+(mem.length>4?' +'+(mem.length-4):'')}
 const own=ownerProfile(),mem=roomMembersList(v.id).length;
 return (own?` Owner: ${own.name} · `:'')+mem+' log · sab baat kar sakte hain';
}
function updateChatSub(){const el=$('#chatSub');if(!el||!view)return;
 const aa=actFor(view.kind,view.id);
 if(aa)el.innerHTML=actHtml(aa,view.kind!=='chat');else el.textContent=chatSubText();
 const isOn=view?.kind==='chat'&&online(view.other);
 el.className='sub'+(aa?' typing':isOn?' on':'');
 const dot=$('#headDot');if(dot)dot.style.display=isOn?'':'none'}
function renderView(){
 syncWpScreen();exitMsgSelect();replyToMsg=null;
 const v=view;
 if(v.kind==='chat'||v.kind==='group'||v.kind==='room')warmMicIfGranted();
 if(v.kind==='settings')return settingsPage(v.page);
 if(v.kind==='activity')return renderActivity();
 if(v.kind==='addfriends')return addFriendsView();
 if(v.kind==='requests')return requestsPage();
 if(v.kind==='newchat')return newChatView();
 if(v.kind==='newgroup')return newGroupView(v.selected||[]);
 if(v.kind==='groupsubject')return groupSubjectView(v.selected||[]);
 if(v.kind==='groupinfo')return groupInfoView();
 if(v.kind==='roominfo'){view={kind:'room',id:v.id,title:v.title};return roomInfoView()}
 if(actCurrent&&actCurrent.key!==actKey(v.kind,v.id))stopActivity();
 ensureActChannels();
 let head='';
 if(v.kind==='chat'){const p=profiles[v.other];
  head=`<span class="avwrap">${av(p,'chatav')}<span class="ondot2" id="headDot" style="display:${online(v.other)?'':'none'}"></span></span><div class="grow"><div class="nm">${esc(p?.name||'')}</div><div class="sub" id="chatSub"></div></div>`}
 else if(v.kind==='group'){localStorage.setItem('gupshup_group_seen_'+v.id,Date.now());unreadByGroup[v.id]=0;const g=groups.find(x=>x.id===v.id);
  head=`<span class="avwrap">${gav(g,'chatav')}</span><div class="grow"><div class="nm">${esc(v.title)}</div><div class="sub" id="chatSub"></div></div>`}
 else head=`<span class="avwrap">${roomMeta[v.id]?.photo_url?`<div class="av grp chatav"><img src="${esc(roomMeta[v.id].photo_url)}" alt=""></div>`:`<div class="av grp chatav" style="font-size:26px">${v.id==='pakistan'?'P':v.id==='world'?'W':esc((v.title||'R').charAt(0))}</div>`}</span>
  <div class="grow"><div class="nm">${esc(v.title)}</div><div class="sub" id="chatSub"></div></div>`;
 app.innerHTML=`<div class="chathead chatview"><button class="iconbtn backbtn" id="backBtn">${ic('back',26)}</button>
 <button class="who" id="whoBtn">${head}</button>
 ${v.kind!=='chat'?'':`<button class="callbtn" id="callBtn" aria-label="Voice call">${ic('phone',22)}</button>
 <button class="callbtn" id="vidBtn" aria-label="Video call">${ic('video',24)}</button>`}
 <button class="iconbtn menubtn" id="menuBtn" aria-label="Menu">${ic('dots',24)}</button></div>
 <div id="pinBar"></div>
 <div class="msgs" id="msgs"></div>
 <div id="replyBar"></div>
 <div id="mentionBox"></div>
 <div id="emojiBox"></div>
 ${chatLocked(v)?`<div class="composer" style="justify-content:center;padding:14px"><span class="small muted">🔒 ${LANG==='ur'?'Sirf admin message kar sakte hain':'Only admins can send messages'}</span></div>`:''}
 <div class="composer" ${chatLocked(v)?'style="display:none"':''}><div class="inputpill">
  <button class="iconbtn emojibtn" id="emojiBtn">${ic('emoji',27)}</button>
  <textarea id="msgIn" maxlength="1900" placeholder="Message likho..." rows="1" autocomplete="off"></textarea>
  <button class="cambtn" id="attachBtn" aria-label="Attach">${ic('clip',23)}</button>
  <button class="cambtn" id="camBtn" aria-label="Camera">${ic('camera',24)}</button>
  <input type="file" id="photoIn" accept="image/*,video/mp4,video/webm,video/quicktime,video/*" multiple hidden>
  <input type="file" id="camIn" accept="image/*,video/*" capture="environment" hidden></div>
 <button class="sendbtn" id="sendBtn" aria-label="Voice message">${ic('micfill',25)}</button></div>`;
 updateChatSub();
 $('#backBtn').onclick=()=>{stopActivity();view=null;render()};
 $('#whoBtn').onclick=()=>{if(v.kind==='chat')userSheet(v.other);
  else if(v.kind==='group')groupInfoView();
  else roomInfoView()};
 const vb=$('#vidBtn'),cb=$('#callBtn');
 if(vb)vb.onclick=()=>startCall('video');
 if(cb)cb.onclick=()=>startCall('voice');
 if(v.kind==='room'){clearMentionBadge(v.id);paintPinBar()}
 $('#menuBtn').onclick=e=>{e.stopPropagation();chatHeadMenu(v)};
 const inp=$('#msgIn'),sendBtn=$('#sendBtn');
 let btnMode='mic';const syncBtn=()=>{const camB=$('#camBtn');
  if(camB)camB.style.display=inp.value.trim()?'none':'';
  const m=inp.value.trim()?'send':'mic';
  if(m===btnMode)return;btnMode=m;
  sendBtn.innerHTML=ic(m==='send'?'sendfill':'micfill',m==='send'?23:25);
  sendBtn.setAttribute('aria-label',m==='send'?'Message bhejo':'Voice message');
  sendBtn.classList.toggle('typing',m==='send');
  sendBtn.classList.remove('btnpop');void sendBtn.offsetWidth;sendBtn.classList.add('btnpop')};
 const grow=()=>{inp.style.height='auto';
  inp.style.height=Math.min(120,inp.scrollHeight)+'px'};
 inp.oninput=()=>{syncBtn();grow();paintMentionBox(inp);
  if(inp.value.trim())sendActivity('typing');else stopActivity()};
 inp.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&settings().chats.enterToSend){
  e.preventDefault();sendMsg()}};
 const sendMsg=async()=>{let body=inp.value.trim();
  if(!body)return;
  if(replyToMsg){body='[reply]'+replyToMsg.name.replace(/[|\n]/g,' ')+'|'+replyToMsg.snip.replace(/[|\n]/g,' ')+'|'+(replyToMsg.mid||'')+'\n'+body;
   replyToMsg=null;paintReplyBar()}
  const mb=$('#mentionBox');if(mb)mb.innerHTML='';
  inp.value='';syncBtn();grow();stopActivity();
  inp.focus(); /* keyboard khula rahe, GupShup ki tarah */
  sendOptimistic(body)};
 bindMicButton(sendBtn,inp,sendMsg);
 $('#emojiBtn').onclick=()=>{
  const box=$('#emojiBox');
  if(box.innerHTML){box.innerHTML='';return}
  const em=['😀','😂','😍','😊','😎','🤔','😢','😡','👍','👏','🙏','🔥','❤️','💚','🎉','😴','🤝','👋','🌙','⭐','🍔','☕','🏏','🇵🇰'];
  const stickers=['😂','❤️','🔥','👍','🎉','😍','🙏','💚','🏏','🇵🇰','⭐','🤝'];
  const bestSt=bestFriendStreak();
  const rewardRow=STREAK_REWARDS.map(([days,emo])=>bestSt>=days
   ?`<button data-sticker="${emo}" title="${days}">${emo}</button>`
   :`<button data-locked="${days}" title="${days}" style="opacity:.45">🔒${days}</button>`).join('');
  box.innerHTML=`<div class="emojipick">${em.map(e=>`<button data-emo>${e}</button>`).join('')}</div>
   <div class="stickerrow"><span>Stickers</span>${stickers.map(e=>`<button data-sticker="${e}">${e}</button>`).join('')}</div>
   <div class="stickerrow"><span>${LANG==='ur'?'Streak inaam':'Streak rewards'}</span>${rewardRow}</div>`;
  box.querySelectorAll('[data-locked]').forEach(b=>b.onclick=()=>toast('🔒 '+b.dataset.locked+' '+(LANG==='ur'?'din ki streak par khulega':'day streak unlocks this')));
  box.querySelectorAll('[data-emo]').forEach(b=>b.onclick=()=>{inp.value+=b.textContent;syncBtn();grow();sendActivity('typing');inp.focus()});
  box.querySelectorAll('[data-sticker]').forEach(b=>b.onclick=()=>{box.innerHTML='';sendOptimistic('[sticker]'+encodeURIComponent(b.dataset.sticker))})};
 const pickPhoto=()=>$('#photoIn').click();
 /* v109: WhatsApp jaisa attach — clip dabao to neeche se sheet,
    Gallery (photo/video) ya Camera. Sirf wohi option jo asal
    kaam karte hain, fake option koi nahi. */
 $('#attachBtn').onclick=()=>{
  document.getElementById('attachSheet')?.remove();
  const sc=document.createElement('div');
  sc.className='scrim';sc.id='attachSheet';
  sc.innerHTML=`<div class="attachsheet">
   <button class="attachopt" id="atGallery">
    <span class="attachic gal">${ic('gallery',26)}</span>Gallery</button>
   <button class="attachopt" id="atCamera">
    <span class="attachic cam">${ic('camera',26)}</span>Camera</button>
  </div>`;
  document.body.append(sc);
  sc.onclick=e=>{if(e.target===sc)sc.remove()};
  sc.querySelector('#atGallery').onclick=()=>{sc.remove();pickPhoto()};
  sc.querySelector('#atCamera').onclick=()=>{sc.remove();$('#camIn').click()};
 };
 $('#camBtn').onclick=()=>$('#camIn').click();
 $('#camIn').onchange=e=>{const files=[...e.target.files];e.target.value='';
  if(files.length)mediaPreviewSheet(files)};
 $('#photoIn').onchange=e=>{const files=[...e.target.files];e.target.value='';
  if(!files.length)return;
  /* v69: photo ho ya video, pehle full-screen preview + caption,
     check karke bhejo — GupShup ki tarah */
  mediaPreviewSheet(files)};
 lastMsgsKey='';lastMsgsHtml='';lastMsgCount=0; /* nayi chat: seedha neeche se shuru */
 paintCachedMsgs(v);
 joinAct(v.kind,v.id); /* v44: channel chat list ke liye bhi zinda rehta hai */
 if((v.kind==='room'||v.kind==='group')&&(iAmMuted(v.kind,v.id)||iAmBanned(v.kind,v.id))){
  inp.disabled=true;inp.placeholder=iAmBanned(v.kind,v.id)?'Tumhein yahan se nikala gaya hai ':'Tumhein mute kiya gaya hai ';
  sendBtn.disabled=true;sendBtn.style.opacity=.4;
  const eb=$('#emojiBtn'),cb2=$('#camBtn'),ab2=$('#attachBtn');
  if(eb){eb.disabled=true;eb.style.opacity=.4}
  if(cb2){cb2.disabled=true;cb2.style.opacity=.4}
  if(ab2){ab2.disabled=true;ab2.style.opacity=.4}}
 loadMessages();
}
function mediaBubbleHtml(md,mine,senderP,pend){
 if(md.kind==='sticker')return `<div class="stickerbub">${esc(decodeURIComponent(md.url))}</div>`;
 const auto=settings().chats.mediaAuto;
 const cap=md.caption?`<div class="mediacap">${richText(md.caption)}</div>`:'';
 const up=pend&&pend.state==='sending'
  ?`<span class="upoverlay"><span class="upringwrap"><span class="upring" style="--p:${Math.round(pend.progress||0)}"></span><span class="upcancel" data-upcancel="${esc(pend.id||'')}" role="button" aria-label="Cancel karo">✕</span></span><b class="uppct">${Math.round(pend.progress||0)}%</b></span>`
  :pend&&(pend.state==='failed'||pend.state==='cancelled')
  ?`<span class="upoverlay failed"><span class="upring failring">!</span><span class="upbtns"><span class="upbtn" data-upretry="${esc(pend.id||'')}" role="button">Dobara bhejo</span><span class="upbtn ghost2" data-updelete="${esc(pend.id||'')}" role="button">Delete</span></span></span>`:'';
 if(md.kind==='photo')return ((auto||md.url.startsWith('blob:'))
  ?`<button class="photobub" data-mediaopen aria-label="Photo kholo"><img class="photo" loading="lazy" decoding="async" src="${esc(md.url)}" alt="Photo">${ovHtml(md.ov)}${up}</button>`
  :`<button class="photoload" data-mediaopen> Photo dekho<br><span>Auto-download band hai, tap karke kholo</span></button>`)+cap;
 if(md.kind==='video')return `<button class="vidbub" data-mediaopen aria-label="Video chalao">
  <video muted playsinline preload="metadata" src="${esc(md.url)}#t=${((md.s||0)+0.1).toFixed(1)}"></video>
  <span class="vidplay">${ic('playfill',30)}</span>${ovHtml(md.ov)}${md.d?`<span class="viddur">${fmtDur(md.d)}</span>`:''}${up}</button>`+cap;
 /* voice v65: asal GupShup reference jaisa — incoming avatar RIGHT,
    outgoing avatar LEFT, saada play triangle, grey waveform, neela dot,
    avatar par neela mic, neeche left duration (time/ticks meta right par) */
 const peaks=md.w?[...md.w].map(c=>parseInt(c,36)/35)
  :Array.from({length:30},(_,i)=>.25+((i*7+md.url.length)%16)/22);
 const NB=44,bars=Array.from({length:NB},(_,i)=>{
  const pos=i/(NB-1)*(peaks.length-1),lo=Math.floor(pos),hi=Math.min(peaks.length-1,lo+1);
  const v=peaks[lo]+(peaks[hi]-peaks[lo])*(pos-lo);
  return `<i style="height:${Math.max(3,Math.round(3+v*23))}px"></i>`}).join('');
 const played=voicePlayed(md.url);
 const vav=`<span class="voiceav">${av(senderP||me,'voiceavimg')}<span class="voicemic">${ic('micfill',17)}</span></span>`;
 return `<div class="voicenote ${mine?'mine':'them'}${played?' played':''}" data-voice="${esc(md.url)}" data-dur="${md.d||0}">
  ${mine?vav:''}<button class="voiceplay" aria-label="Voice suno">${ic('playfill',31)}</button>
  <span class="voicecol"><span class="voicebars">${bars}<span class="voicedot"></span></span>
  <span class="voicerow"><span class="voicedur">${fmtDur(md.d)}</span><button class="voicespeed" aria-label="Speed">1x</button></span></span>
  ${mine?'':vav}</div>`+cap;
}
let voiceAudio=null,voiceEl=null,voiceUrl=null,voiceMiniT=null;
/* v81: voice ek hi persistent audio se chalta hai jo page ke re-render se
   alag body mein rehta hai — scroll karo, chat badlo, kahin bhi jao,
   voice tab tak chalta rahega jab tak user khud pause/stop na kare
   ya voice khatam na ho jaye. Chat se bahar ho to neeche chhoti patti
   se pause/stop kar sakte ho. */
function voiceMini(){
 let bar=document.getElementById('voiceMini');
 const playing=voiceAudio&&voiceUrl&&!voiceAudio.paused&&!voiceAudio.ended;
 let bubbleVisible=false;
 if(playing){const el=document.querySelector('.voicenote[data-voice="'+CSS.escape(voiceUrl)+'"]');
  if(el){const r=el.getBoundingClientRect();
   bubbleVisible=r.bottom>70&&r.top<innerHeight-90}}
 if(!playing||bubbleVisible){bar?.remove();return}
 if(!bar){bar=document.createElement('div');bar.id='voiceMini';
  bar.innerHTML='<button id="vmPlay" aria-label="Voice pause karo"></button>'
   +'<span class="vmgrow"><b>Voice message</b><small id="vmTime"></small></span>'
   +'<button id="vmStop" aria-label="Voice band karo">\u2715</button>';
  document.body.append(bar);
  bar.querySelector('#vmPlay').onclick=()=>{
   if(!voiceAudio)return;
   if(voiceAudio.paused)voiceAudio.play();else voiceAudio.pause();
   voiceMini()};
  bar.querySelector('#vmStop').onclick=()=>{
   if(voiceAudio){voiceAudio.pause();try{voiceAudio.currentTime=0}catch(e){}}
   voiceUrl=null;voiceEl=null;bar.remove();
   document.querySelectorAll('.voicenote.playing').forEach(x=>{
    x.classList.remove('playing');
    const pb=x.querySelector('.voiceplay');if(pb)pb.innerHTML=ic('playfill',31)})};}
 const pb=bar.querySelector('#vmPlay');
 pb.innerHTML=ic(voiceAudio.paused?'playfill':'pausefill',24);
 bar.querySelector('#vmTime').textContent=
  fmtDur(voiceAudio.currentTime)+' / '+fmtDur(voiceAudio.duration||0);}
function voiceMiniWatch(){clearInterval(voiceMiniT);
 voiceMiniT=setInterval(voiceMini,500);voiceMini()}
const voiceCache=new Map(); /* v36: voice pehle se tayyar, play dabate hi direct chale */
function preloadVoice(url){if(!url||voiceCache.has(url))return voiceCache.get(url);
 const a=new Audio();a.preload='auto';a.src=url;try{a.load()}catch(e){}
 voiceCache.set(url,a);
 while(voiceCache.size>12){const k=voiceCache.keys().next().value;
  if(voiceAudio&&voiceCache.get(k)===voiceAudio)break;voiceCache.delete(k)}
 return a}
function voicePlayed(url){try{return JSON.parse(localStorage.getItem('gupshup_voice_played')||'[]').includes(url)}catch(e){return false}}
function markVoicePlayed(url,el){try{const a=JSON.parse(localStorage.getItem('gupshup_voice_played')||'[]');
 if(!a.includes(url)){a.push(url);localStorage.setItem('gupshup_voice_played',JSON.stringify(a.slice(-300)))}}catch(e){}
 el?.classList.add('played')}
function bindMediaBubbles(){
 document.querySelectorAll('[data-upcancel]').forEach(el=>el.onclick=e=>{
  e.preventDefault();e.stopPropagation();
  const pm=pendingMsgs.find(x=>x.id===el.dataset.upcancel);
  if(pm&&pm.cancelMedia)pm.cancelMedia()});
 document.querySelectorAll('[data-upretry]').forEach(el=>el.onclick=e=>{
  e.preventDefault();e.stopPropagation();
  const pm=pendingMsgs.find(x=>x.id===el.dataset.upretry);
  if(pm&&pm.retryMedia)pm.retryMedia()});
 document.querySelectorAll('[data-updelete]').forEach(el=>el.onclick=e=>{
  e.preventDefault();e.stopPropagation();
  const pm=pendingMsgs.find(x=>x.id===el.dataset.updelete);
  if(pm&&pm.deleteMedia)pm.deleteMedia()});
 document.querySelectorAll('[data-mediaopen]').forEach(el=>el.onclick=e=>{
  if(msgSel)return;
  if(e.target.closest('[data-upcancel],[data-upretry],[data-updelete]'))return;
  const pd=el.closest('.bub')?.dataset.pending;
  if(pd==='failed'||pd==='cancelled'||pd==='sending')return;
  const mid=el.closest('.bub')?.dataset.mid;
  if(mid)openMediaViewer(mid)});
 [...document.querySelectorAll('.voicenote')].slice(-8).forEach(el=>preloadVoice(el.dataset.voice));
 document.querySelectorAll('.voicenote').forEach(el=>{
  const playBtn=el.querySelector('.voiceplay'),durEl=el.querySelector('.voicedur'),
   barsEl=el.querySelector('.voicebars'),dot=el.querySelector('.voicedot'),
   speedBtn=el.querySelector('.voicespeed'),bars=[...barsEl.querySelectorAll('i')];
  const total=parseFloat(el.dataset.dur)||0;
  const setPlay=on=>{playBtn.innerHTML=ic(on?'pausefill':'playfill',31);
   el.classList.toggle('playing',!!on)};
  const paint=(cur,dur)=>{const r=dur?Math.min(1,cur/dur):0;
   bars.forEach((b,i)=>b.classList.toggle('on',(i+0.5)/bars.length<=r));
   dot.style.left=`calc(${r*100}% + ${7-r*14}px)`;dot.style.opacity=1;
   durEl.textContent=fmtDur(cur>0?cur:(dur||total))};
  const stopOther=()=>{if(voiceAudio&&voiceUrl!==el.dataset.voice){voiceAudio.pause();
   const pb=voiceEl?.querySelector('.voiceplay');
   if(pb)pb.innerHTML=ic('playfill',31);voiceEl?.classList.remove('playing')}};
  const startAt=frac=>{
   stopOther();
   if(voiceUrl!==el.dataset.voice||!voiceAudio){voiceAudio=preloadVoice(el.dataset.voice)||new Audio(el.dataset.voice);voiceEl=el;voiceUrl=el.dataset.voice;
    if(!voiceAudio.isConnected){voiceAudio.style.display='none';document.body.append(voiceAudio)}
    voiceAudio.playbackRate=parseFloat(speedBtn.textContent)||1;
    voiceAudio.ontimeupdate=()=>{if(voiceAudio.duration){paint(voiceAudio.currentTime,voiceAudio.duration);
     if(voiceAudio.currentTime/voiceAudio.duration>.9)markVoicePlayed(el.dataset.voice,el)}};
    voiceAudio.onended=()=>{setPlay(false);markVoicePlayed(el.dataset.voice,el);
     paint(0,voiceAudio.duration||total);try{voiceAudio.currentTime=0}catch(e){}voiceAudio=null;voiceEl=null;voiceUrl=null;voiceMini();
     /* v66 GupShup: agli voice bhi usi bande ki ho to khud chal jaye */
     const row=el.closest('.bubrow'),sender=row?.querySelector('[data-sender]')?.dataset.sender;
     let nx=row?.nextElementSibling;
     while(nx&&!nx.classList.contains('bubrow'))nx=nx.nextElementSibling;
     const nv=nx?.querySelector('.voicenote');
     if(nv&&nx.querySelector('[data-sender]')?.dataset.sender===sender&&nv._voiceStart){
      nv.scrollIntoView({block:'nearest',behavior:'smooth'});
      setTimeout(()=>nv._voiceStart(0),250)}};
    voiceAudio.onloadedmetadata=()=>{if(frac)voiceAudio.currentTime=frac*voiceAudio.duration};}
   else if(frac&&voiceAudio.duration)voiceAudio.currentTime=frac*voiceAudio.duration;
   voiceEl=el;setPlay(true); /* direct play, loading ka intezaar nahi */
   voiceAudio.play().catch(()=>{setPlay(false);toast('Voice nahi chali, dobara try karo')});
   voiceMiniWatch();};
  el._voiceStart=startAt;
  if(voiceUrl===el.dataset.voice&&voiceAudio&&!voiceAudio.paused){
   voiceEl=el;setPlay(true);
   if(voiceAudio.duration)paint(voiceAudio.currentTime,voiceAudio.duration)}
  playBtn.onclick=()=>{
   if(voiceUrl===el.dataset.voice&&voiceAudio){
    voiceEl=el;
    if(voiceAudio.paused){voiceAudio.play();setPlay(true)}
    else{voiceAudio.pause();setPlay(false)}
    voiceMini();return}
   startAt(0)};
  barsEl.onclick=e=>{const r=barsEl.getBoundingClientRect();
   startAt(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)))};
  speedBtn.onclick=()=>{
   const rates=[1,1.5,2];const cur=parseFloat(speedBtn.textContent)||1;
   const next=rates[(rates.indexOf(cur)+1)%rates.length];
   speedBtn.textContent=next+'x';
   if(voiceUrl===el.dataset.voice&&voiceAudio)voiceAudio.playbackRate=next;
  };
 });
}
/* ---------- v69: GupShup jaisa media system ----------
   Photo/video tap = poori screen viewer (zoom, swipe gallery, caption,
   bhejne wala + waqt, download/share). Bhejne se pehle full-screen
   preview + caption (video mein trim bhi), phir bubble foran chat mein
   aur upload ka % usi bubble par — GupShup ki tarah. */
function chatMediaItems(){
 const out=[];
 for(const m of lastMsgsData.values()){
  const rp=parseReply(m.body),md=msgMedia(rp?rp.rest:m.body);
  if(md&&(md.kind==='photo'||md.kind==='video'))
   out.push({id:m.id,sender:m.sender,created_at:m.created_at,...md});
 }
 return out;
}
async function mediaFileOf(item){
 const label=item.kind==='video'?'Video download ho rahi hai':'Photo download ho rahi hai';
 const id='dl-'+item.id,ac=new AbortController();
 shadeProg(id,label,0,{loaded:0,total:0,cancel:()=>ac.abort()});dlPill(0);
 let blob;
 try{
  const res=await fetch(item.url,{signal:ac.signal});
  if(!res.ok||!res.body)throw new Error('download fail');
  const total=parseInt(res.headers.get('content-length')||'0',10);
  const reader=res.body.getReader(),chunks=[];let got=0;
  for(;;){const{done,value}=await reader.read();if(done)break;
   chunks.push(value);got+=value.length;
   const pct=total?Math.round(got/total*100):null;
   shadeProg(id,label,pct,{loaded:got,total,cancel:()=>ac.abort()});dlPill(pct)}
  blob=new Blob(chunks,{type:res.headers.get('content-type')||''});
 }catch(e){shadeDone(id);dlPill(null,'Download failed');throw e}
 shadeDone(id);
 const ext=(item.url.split('?')[0].match(/\.(\w{3,4})$/)||[])[1]
  ||(item.kind==='video'?'mp4':'jpg');
 return new File([blob],'gupshup-'+item.kind+'.'+ext,{type:blob.type||(item.kind==='video'?'video/mp4':'image/jpeg')});
}

async function downloadMediaItem(item){
 try{
  const f=await mediaFileOf(item),u=URL.createObjectURL(f);
  const a=document.createElement('a');a.href=u;a.download=f.name;
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(u),4000);
  toast('Download ho gaya ');
 }catch(e){if(e&&e.name==='AbortError')return;
  window.open(item.url,'_blank');toast('Nayi screen mein khul gaya, wahan se save kar lo')}
}
async function shareMediaItem(item){
 try{
  const f=await mediaFileOf(item);
  if(navigator.canShare&&navigator.canShare({files:[f]})){
   await navigator.share({files:[f],title:'GupShup',text:item.caption||''});return;
  }
  throw new Error('no file share');
 }catch(e){
  if(e&&e.name==='AbortError')return;
  try{
   if(navigator.share){await navigator.share({title:'GupShup',text:item.caption||'GupShup par dekho',url:item.url});return}
   throw new Error('no share');
  }catch(e2){
   if(e2&&e2.name==='AbortError')return;
   try{await navigator.clipboard.writeText(item.url);toast('Link copy ho gaya ')}
   catch(e3){toast('Share nahi hua, dobara try karo')}
  }
 }
}
function closeMediaViewer(){
 const v=$('#mediaviewer');if(!v)return;
 v.querySelector('video')?.pause();v.remove();
 document.removeEventListener('keydown',mediaViewerKeys);
}
let mediaViewerKeys=null;
function openMediaViewer(mid){
 const items=chatMediaItems();
 let idx=items.findIndex(x=>x.id===mid);
 if(idx<0)return;
 closeMediaViewer();
 const ov=document.createElement('div');
 ov.id='mediaviewer';ov.className='mediaviewer';
 document.body.append(ov);
 const render=()=>{
  const item=items[idx],p=profiles[item.sender];
  const mine=item.sender===me.id;
  ov.innerHTML=`
  <div class="mvtop">
   <button class="mvbtn" id="mvBack" aria-label="Wapas">${ic('back',24)}</button>
   <span class="mvav">${av(p,'mvavimg')}</span>
   <span class="grow mvwho"><b>${esc(mine?(LANG==='ur'?'Tum':'You'):(p?.name||'User'))}</b>
    <small>${dateLabel(item.created_at)} · ${time(item.created_at)}</small></span>
   <span class="mvcount">${idx+1} / ${items.length}</span>
   <button class="mvbtn" id="mvShare" aria-label="Share karo">${ic('share',23)}</button>
   <button class="mvbtn" id="mvDl" aria-label="Download karo">${ic('download',23)}</button>
  </div>
  <div class="mvstage" id="mvStage">
   ${item.kind==='photo'
    ?`<img id="mvImg" src="${esc(item.url)}" alt="Photo" draggable="false">${ovHtml(item.ov)}`
    :`<video id="mvVid" src="${esc(item.url)}" playsinline preload="auto"></video>
      ${ovHtml(item.ov)}
      <button class="mvbigplay" id="mvBigPlay" aria-label="Video chalao">${ic('playfill',44)}</button>`}
   ${idx>0?`<button class="mvnav prev" id="mvPrev" aria-label="Pehli">‹</button>`:''}
   ${idx<items.length-1?`<button class="mvnav next" id="mvNext" aria-label="Agli">›</button>`:''}
  </div>
  ${item.kind==='video'?`<div class="mvcontrols">
    <button class="mvbtn" id="mvPlay" aria-label="Play ya pause">${ic('pausefill',24)}</button>
    <span class="mvtime" id="mvCur">0:00</span>
    <input id="mvSeek" type="range" min="0" max="1000" value="0" aria-label="Video aage peeche karo">
    <span class="mvtime" id="mvTot">${fmtDur(item.d)}</span>
    <button class="mvbtn mvsmall" id="mvSpeed" aria-label="Speed">1x</button>
    <button class="mvbtn" id="mvMute" aria-label="Awaaz band ya on">${ic('volume',23)}</button>
    <button class="mvbtn" id="mvFull" aria-label="Poori screen">${ic('expand',22)}</button>
   </div>`:''}
  ${item.caption?`<div class="mvcap">${richText(item.caption)}</div>`:''}
  ${items.length>1?`<div class="mvthumbs">${items.map((x,i)=>
    `<button class="mvthumb${i===idx?' on':''}" data-mvthumb="${i}" aria-label="${x.kind==='video'?'Video':'Photo'} ${i+1}">
     ${x.kind==='photo'?`<img src="${esc(x.url)}" alt="" loading="lazy">`
      :`<video muted playsinline preload="metadata" src="${esc(x.url)}#t=0.1"></video><span>▶</span>`}
    </button>`).join('')}</div>`:''}`;
  ov.querySelector('#mvBack').onclick=closeMediaViewer;
  ov.querySelector('#mvDl').onclick=()=>downloadMediaItem(item);
  ov.querySelector('#mvShare').onclick=()=>shareMediaItem(item);
  const go=d=>{const n=idx+d;if(n<0||n>=items.length)return;
   ov.querySelector('video')?.pause();idx=n;render()};
  ov.querySelector('#mvPrev')&&(ov.querySelector('#mvPrev').onclick=e=>{e.stopPropagation();go(-1)});
  ov.querySelector('#mvNext')&&(ov.querySelector('#mvNext').onclick=e=>{e.stopPropagation();go(1)});
  ov.querySelectorAll('[data-mvthumb]').forEach(b=>b.onclick=()=>{
   ov.querySelector('#mvVid')?.pause();idx=+b.dataset.mvthumb;render()});
  ov.querySelector('.mvthumb.on')?.scrollIntoView({inline:'center',block:'nearest'});
  const stage=ov.querySelector('#mvStage');
  /* swipe: left/right = agli/pehli photo-video (zoom ho to swipe nahi) */
  let sx=0,sy=0,swiping=false;
  stage.addEventListener('pointerdown',e=>{
   if(e.target.closest('.mvnav,.mvbigplay'))return;
   sx=e.clientX;sy=e.clientY;swiping=true});
  stage.addEventListener('pointerup',e=>{
   if(!swiping)return;swiping=false;
   if(item.kind==='photo'&&zoom.scale>1.05)return;
   const dx=e.clientX-sx,dy=e.clientY-sy;
   if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)go(dx<0?1:-1);
  });
  const zoom={scale:1,x:0,y:0};
  if(item.kind==='photo'){
   const img=ov.querySelector('#mvImg');
   const paint=()=>{img.style.transform=`translate(${zoom.x}px,${zoom.y}px) scale(${zoom.scale})`;
    img.classList.toggle('zoomed',zoom.scale>1.05)};
   let lastTap=0;const ptrs=new Map();let pinch0=0,scale0=1,pan0=null;
   img.addEventListener('pointerdown',e=>{
    img.setPointerCapture(e.pointerId);
    ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(ptrs.size===2){const[a,b]=[...ptrs.values()];
     pinch0=Math.hypot(a.x-b.x,a.y-b.y);scale0=zoom.scale}
    else pan0={x:e.clientX-zoom.x,y:e.clientY-zoom.y};
   });
   img.addEventListener('pointermove',e=>{
    if(!ptrs.has(e.pointerId))return;
    ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(ptrs.size===2&&pinch0){const[a,b]=[...ptrs.values()];
     zoom.scale=Math.max(1,Math.min(4,scale0*Math.hypot(a.x-b.x,a.y-b.y)/pinch0));
     if(zoom.scale<=1.02){zoom.x=0;zoom.y=0}paint()}
    else if(zoom.scale>1.05&&pan0){
     zoom.x=e.clientX-pan0.x;zoom.y=e.clientY-pan0.y;paint()}
   });
   const up=e=>{ptrs.delete(e.pointerId);
    if(!ptrs.size&&zoom.scale<=1.02){zoom.scale=1;zoom.x=0;zoom.y=0;paint()}};
   img.addEventListener('pointerup',up);img.addEventListener('pointercancel',up);
   img.addEventListener('click',e=>{
    const now=Date.now();
    if(now-lastTap<320){ /* double tap = zoom on/off, GupShup ki tarah */
     if(zoom.scale>1.05){zoom.scale=1;zoom.x=0;zoom.y=0}
     else{zoom.scale=2.5;
      const r=img.getBoundingClientRect();
      zoom.x=(r.left+r.width/2-e.clientX)*0.9;
      zoom.y=(r.top+r.height/2-e.clientY)*0.9}
     paint();lastTap=0;
    }else lastTap=now;
   });
   img.addEventListener('wheel',e=>{e.preventDefault();
    zoom.scale=Math.max(1,Math.min(4,zoom.scale*(e.deltaY<0?1.12:0.89)));
    if(zoom.scale<=1.02){zoom.x=0;zoom.y=0}paint()},{passive:false});
  }else{
   const vid=ov.querySelector('#mvVid'),big=ov.querySelector('#mvBigPlay'),
    playBtn=ov.querySelector('#mvPlay'),seek=ov.querySelector('#mvSeek'),
    cur=ov.querySelector('#mvCur'),tot=ov.querySelector('#mvTot');
   const ts=item.s||0,te=item.e||0,span=()=>te>ts?te-ts:(vid.duration||item.d||0);
   if(item.ov&&item.ov.mute)vid.muted=true;
   ovMusicPlay(item.ov,vid,ov);
   const sync=()=>{
    playBtn.innerHTML=ic(vid.paused?'playfill':'pausefill',24);
    big.style.display=vid.paused?'grid':'none';
    cur.textContent=fmtDur(Math.max(0,vid.currentTime-ts));
    if(span()){
     tot.textContent=fmtDur(span());
     if(document.activeElement!==seek)
      seek.value=Math.round(Math.max(0,vid.currentTime-ts)/span()*1000);
    }
    if(te>ts&&vid.currentTime>=te){vid.pause();try{vid.currentTime=ts}catch(e){}sync2()}};
   const sync2=()=>{cur.textContent='0:00';seek.value=0;
    playBtn.innerHTML=ic('playfill',24);big.style.display='grid'};
   const toggle=()=>{if(vid.paused)vid.play().catch(()=>{});else vid.pause()};
   vid.onclick=toggle;big.onclick=toggle;playBtn.onclick=toggle;
   vid.addEventListener('play',sync);vid.addEventListener('pause',sync);
   vid.addEventListener('timeupdate',sync);
   vid.addEventListener('loadedmetadata',sync);
   vid.addEventListener('ended',sync);
   seek.oninput=()=>{if(span()){
    vid.currentTime=ts+seek.value/1000*span();
    cur.textContent=fmtDur(Math.max(0,vid.currentTime-ts))}};
   ov.querySelector('#mvMute').onclick=e=>{
    vid.muted=!vid.muted;
    e.currentTarget.innerHTML=ic(vid.muted?'mute':'volume',23)};
   ov.querySelector('#mvSpeed').onclick=e=>{
    const rates=[1,1.5,2],n=rates[(rates.indexOf(vid.playbackRate)+1)%rates.length];
    vid.playbackRate=n;e.currentTarget.textContent=n+'x'};
   ov.querySelector('#mvFull').onclick=()=>{
    const el=vid.requestFullscreen?vid:ov;
    if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
    else el.requestFullscreen?.().catch(()=>toast('Poori screen is phone par nahi khuli'))};
   if(ts>0)vid.addEventListener('loadedmetadata',()=>{
    try{vid.currentTime=ts}catch(e){}},{once:true});
   /* seedha chale, awaaz ke saath; browser roke to khamosh chale + tap par awaaz */
   vid.play().catch(()=>{vid.muted=true;
    ov.querySelector('#mvMute').innerHTML=ic('mute',23);
    vid.play().catch(()=>{});sync()});
   sync();
  }
 };
 mediaViewerKeys=e=>{
  if(!$('#mediaviewer'))return;
  if(e.key==='Escape')closeMediaViewer();
  else if(e.key==='ArrowRight'&&idx<items.length-1){idx++;render()}
  else if(e.key==='ArrowLeft'&&idx>0){idx--;render()}
 };
 document.addEventListener('keydown',mediaViewerKeys);
 render();
}
function videoPlayerSheet(url){
 /* purana naam rakha hai — ab poori screen wala player khulta hai */
 const it=chatMediaItems().find(x=>x.url===url);
 if(it)return openMediaViewer(it.id);
 sheet(`<div class="vidplayer"><video src="${esc(url)}" controls playsinline autoplay style="width:100%;max-height:70vh;border-radius:14px;background:#000"></video>
 <button class="btn ghost" onclick="document.getElementById('modal')?.remove()" style="margin-top:10px">Band Karo</button></div>`);
}
function probeVideoDur(f){
 return new Promise(res=>{
  const u=URL.createObjectURL(f),v=document.createElement('video');
  v.preload='metadata';v.muted=true;
  const done=d=>{URL.revokeObjectURL(u);res(d||0)};
  v.onloadedmetadata=()=>done(isFinite(v.duration)?v.duration:0);
  v.onerror=()=>done(0);
  setTimeout(()=>done(0),6000);
  v.src=u;
 });
}
async function maybeCompressPhoto(f){
 if(!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size<1600000)return f;
 try{
  const bmp=await createImageBitmap(f);
  const sc=Math.min(1,1600/Math.max(bmp.width,bmp.height));
  if(sc>=1&&f.size<2600000){bmp.close?.();return f}
  const c=document.createElement('canvas');
  c.width=Math.round(bmp.width*sc);c.height=Math.round(bmp.height*sc);
  c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);bmp.close?.();
  const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.85));
  return blob&&blob.size<f.size?new File([blob],'photo.jpg',{type:'image/jpeg'}):f;
 }catch(e){return f}
}
function paintPendingProgress(item){
 const bub=document.querySelector(`.bub[data-mid="${item.id}"]`);
 if(!bub)return;
 const p=Math.max(0,Math.min(100,Math.round(item.progress||0)));
 const ring=bub.querySelector('.upring'),pct=bub.querySelector('.uppct');
 if(ring)ring.style.setProperty('--p',p);
 if(pct)pct.textContent=p+'%';
}
function sendChatMedia(f,opts={}){
 const v=opts.view||view;if(!v)return Promise.resolve(false);
 const kind=opts.kind||((f.type.startsWith('video/')||VID_EXT.test(f.name))?'video':'photo');
 const caption=(opts.caption||'').trim();
 const blobUrl=URL.createObjectURL(f);
 const dur0=opts.dur||0;
 const trimS=opts.trimS||0,trimE=opts.trimE||dur0;
 const trimmed=kind==='video'&&dur0>0&&(trimS>0.05||trimE<dur0-0.05);
 const showDur=trimmed?Math.max(0,trimE-trimS):dur0;
 let ov=opts.ov||null;
 const hashOf=()=>{const enc=ovEncode(ov);
  return (kind==='video'?'#d='+showDur.toFixed(1)
   +(trimmed?'&s='+trimS.toFixed(1)+'&e='+trimE.toFixed(1):''):'')
   +(enc?(kind==='video'?'&ov=':'#ov=')+enc:'')};
 let hash=hashOf();
 const body0='['+kind+']'+blobUrl+hash+(caption?'\n'+caption:'');
 const pend=makePending(body0,v);
 pend.progress=0;pend.retryBody=null;pend.blobUrl=blobUrl;
 refreshPending(pend);
 const attempt=async()=>{
  const token=makeCancelToken();pend.token=token;
  pend.state='sending';pend.progress=pend.realUrl?98:0;
  refreshPending(pend);paintPendingProgress(pend);
  try{
   if(!pend.realUrl){
    let out=f;
    if(kind==='photo'){
     shadeProg(pend.id,'Photo bhej rahe hain',null,{cancel:()=>token.cancel()});
     out=opts.quality==='hd'?f:await maybeCompressPhoto(f);shadeDone(pend.id);
     if(token.cancelled)throw Object.assign(new Error('cancel'),{cancelled:true});
    }
    /* v99: video asal file direct — conversion nahi, offset nahi.
       Cut ho to chalne wala hissa s/e se bandha hai, file asal hai,
       is liye awaaz/lips bilkul asal waqt par rehte hain. */
    if(opts.musicFile&&!(ov&&ov.m)){
     const mUrl=await uploadPhoto(opts.musicFile,'music-',
      {id:pend.id,token});
     if(token.cancelled)throw Object.assign(new Error('cancel'),{cancelled:true});
     if(mUrl){ov={...(ov||{i:[],mute:0}),m:mUrl};hash=hashOf()}}
    const up=await uploadWithProgress(out,kind==='video'?'chatvid-':'chat-',
     p=>{pend.progress=p;paintPendingProgress(pend)},
     kind==='video'?'Video bhej rahe hain':'Photo bhej rahe hain',
     {id:pend.id,token});
    if(token.cancelled)throw Object.assign(new Error('cancel'),{cancelled:true});
    if(!up)throw new Error('upload fail');
    pend.realUrl=up;
   }
   if(token.cancelled)throw Object.assign(new Error('cancel'),{cancelled:true});
   pend.progress=99;paintPendingProgress(pend);
   const finalBody='['+kind+']'+pend.realUrl+hash+(caption?'\n'+caption:'');
   pend.body=finalBody;
   const ok=await insertMsg(finalBody,v,false,pend);
   if(!ok)throw new Error('send fail');
   pend.progress=100;shadeDone(pend.id);
   setTimeout(()=>URL.revokeObjectURL(blobUrl),5000);
   return true;
  }catch(e){
   shadeDone(pend.id);
   if(token.cancelled||(e&&e.cancelled)){
    pend.state='cancelled';refreshPending(pend);return false}
   pend.state='failed';refreshPending(pend);
   toast(kind==='video'?'Video nahi gayi':'Photo nahi gayi');
   return false;
  }
 };
 pend.retryMedia=attempt;
 pend.cancelMedia=()=>{if(pend.token)pend.token.cancel()};
 pend.deleteMedia=()=>{pendingMsgs=pendingMsgs.filter(x=>x!==pend);
  try{URL.revokeObjectURL(blobUrl)}catch(e){}refreshPending(pend)};
 return attempt();
}

function mediaPreviewSheet(files){
 files=[...files].filter(f=>f.type.startsWith('image/')
  ||f.type.startsWith('video/')||VID_EXT.test(f.name));
 if(!files.length)return toast('Photo ya video chuno');
 const bigVid=files.find(f=>(f.type.startsWith('video/')||VID_EXT.test(f.name))
  &&f.size>50*1024*1024);
 if(bigVid)return toast('Video 50MB se bari hai. Choti video chuno');
 const bigPhoto=files.find(f=>f.type.startsWith('image/')&&f.size>25*1024*1024);
 if(bigPhoto)return toast('Photo bohat bari hai. Choti photo chuno');
 const v0=view;
 if(files.length===1){
  const f=files[0];
  const kind=(f.type.startsWith('video/')||VID_EXT.test(f.name))?'video':'photo';
  const toLabel=v0.kind==='chat'?(profiles[v0.other]?.name||'')
   :(v0.title||'');
  const toAv=v0.kind==='chat'?av(profiles[v0.other],'sm')
   :v0.kind==='group'?gav(groups.find(x=>x.id===v0.id),'sm')
   :`<span class="av sm grp">${esc((v0.title||'R').charAt(0))}</span>`;
  mediaEditor({file:f,kind,mode:'chat',toLabel,toAv,onSend:res=>{
   sendChatMedia(res.file||f,{kind,caption:res.caption,view:v0,dur:res.dur,quality:res.quality,
    trimS:res.trimS,trimE:res.trimE,ov:res.ov,musicFile:res.musicFile})}});
  return}
 const urls=files.map(f=>URL.createObjectURL(f));
 const kinds=files.map(f=>(f.type.startsWith('video/')||VID_EXT.test(f.name))?'video':'photo');
 const singleVideo=files.length===1&&kinds[0]==='video';
 let sel=0,dur=0,trimS=0,trimE=0;
 document.getElementById('mediaprev')?.remove();
 const ov=document.createElement('div');
 ov.id='mediaprev';ov.className='mediaprev';
 document.body.append(ov);
 const close=()=>{ov.querySelector('video')?.pause();ov.remove();
  urls.forEach(u=>URL.revokeObjectURL(u))};
 const renderMain=()=>{
  const stage=ov.querySelector('#mpStage');
  stage.innerHTML=kinds[sel]==='photo'
   ?`<img src="${urls[sel]}" alt="Photo preview">`
   :`<video id="mpVid" src="${urls[sel]}" controls playsinline preload="auto"></video>`;
  ov.querySelectorAll('[data-mp-thumb]').forEach((b,i)=>
   b.classList.toggle('on',i===sel));
  const vid=ov.querySelector('#mpVid');
  if(vid&&singleVideo){
   vid.onloadedmetadata=()=>{
    dur=isFinite(vid.duration)?vid.duration:0;trimS=0;trimE=dur;
    paintTrim();makeFilmStrip(vid);
   };
   vid.ontimeupdate=()=>{
    if(dur&&trimE>trimS&&vid.currentTime>=trimE-0.05&&!vid.paused){
     vid.pause();vid.currentTime=trimS}
   };
   vid.onplay=()=>{
    if(dur&&(vid.currentTime<trimS||vid.currentTime>=trimE-0.05))
     vid.currentTime=trimS;
   };
  }
 };
 const paintTrim=()=>{
  const sel=ov.querySelector('#mpTrimSel');if(!sel||!dur)return;
  sel.style.left=(trimS/dur*100)+'%';
  sel.style.width=Math.max(4,(trimE-trimS)/dur*100)+'%';
  const lbl=ov.querySelector('#mpTrimLbl');
  if(lbl)lbl.textContent=fmtDur(trimE-trimS);
 };
 const makeFilmStrip=vid=>{
  const strip=ov.querySelector('#mpFrames');if(!strip||!dur)return;
  const cv=document.createElement('canvas');cv.width=72;cv.height=48;
  const cx=cv.getContext('2d');let i=0;const N=8;
  const grab=()=>{if(i>=N||!document.body.contains(ov))return;
   const t=dur*(i+0.5)/N;
   const onSeek=()=>{vid.removeEventListener('seeked',onSeek);
    try{cx.drawImage(vid,0,0,72,48);
     const img=document.createElement('img');img.src=cv.toDataURL('image/jpeg',0.6);
     strip.append(img)}catch(e){}
    i++;grab()};
   vid.addEventListener('seeked',onSeek);try{vid.currentTime=t}catch(e){onSeek()}};
  grab();
 };
 ov.innerHTML=`
 <div class="mptop">
  <button class="mvbtn" id="mpClose" aria-label="Band karo">${ic('x',24)}</button>
  ${singleVideo?`<div class="mptrim" id="mpTrim">
    <div class="mpframes" id="mpFrames"></div>
    <div class="mptrimsel" id="mpTrimSel">
     <span class="mphandle left" id="mpHandleL"></span>
     <span class="mphandle right" id="mpHandleR"></span>
    </div>
   </div><span class="mptrimlbl" id="mpTrimLbl"></span>`:''}
 </div>
 <div class="mpstage" id="mpStage"></div>
 ${files.length>1?`<div class="mvthumbs mpstrip">${files.map((f,i)=>
   `<button class="mvthumb${i===0?' on':''}" data-mp-thumb="${i}" aria-label="Item ${i+1}">
    ${kinds[i]==='photo'?`<img src="${urls[i]}" alt="">`
     :`<video muted playsinline preload="metadata" src="${urls[i]}#t=0.1"></video><span>▶</span>`}
   </button>`).join('')}</div>`:''}
 <div class="mpbottom">
  <input id="mpCap" maxlength="300" placeholder="Caption likho…" autocomplete="off">
  <button class="mpsend" id="mpSend" aria-label="Bhejo">${ic('sendfill',24)}</button>
 </div>`;
 renderMain();
 ov.querySelector('#mpClose').onclick=close;
 ov.querySelectorAll('[data-mp-thumb]').forEach(b=>b.onclick=()=>{
  ov.querySelector('#mpVid')?.pause();sel=+b.dataset.mpThumb;renderMain()});
 if(singleVideo){
  const bar=ov.querySelector('#mpTrim');
  const drag=(el,side)=>{
   el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();
    const move=ev=>{if(!dur)return;const r=bar.getBoundingClientRect();
     const t=Math.max(0,Math.min(dur,(ev.clientX-r.left)/r.width*dur));
     if(side==='l')trimS=Math.min(t,Math.max(0,trimE-1));
     else trimE=Math.max(t,trimS+1);
     paintTrim();
     const vid=ov.querySelector('#mpVid');
     if(vid&&side==='l')vid.currentTime=trimS};
    const up=()=>{removeEventListener('pointermove',move);
     removeEventListener('pointerup',up)};
    addEventListener('pointermove',move);addEventListener('pointerup',up)});
  };
  drag(ov.querySelector('#mpHandleL'),'l');
  drag(ov.querySelector('#mpHandleR'),'r');
 }
 ov.querySelector('#mpCap').onkeydown=e=>{
  if(e.key==='Enter'){e.preventDefault();ov.querySelector('#mpSend').click()}};
 ov.querySelector('#mpSend').onclick=async()=>{
  const btn=ov.querySelector('#mpSend');
  btn.disabled=true;btn.style.opacity=.55;
  const caption=ov.querySelector('#mpCap').value.trim();
  const okFiles=[];
  for(let i=0;i<files.length;i++){
   if(await mediaBlocked(files[i],kinds[i]==='video')){
    toast(' Ek '+(kinds[i]==='video'?'video':'photo')+' nahi bhej sakte, woh chhor di');
   }else okFiles.push(i);
  }
  if(!okFiles.length){btn.disabled=false;btn.style.opacity=1;return}
  const jobs=okFiles.map((fi,n)=>({f:files[fi],kind:kinds[fi],
   caption:n===0?caption:'',view:v0,
   dur:singleVideo?dur:0,trimS:singleVideo?trimS:0,
   trimE:singleVideo?trimE:0}));
  close();
  /* ek ke baad ek upload — har bubble par apna % dikhega */
  (async()=>{for(const j of jobs)await sendChatMedia(j.f,j)})();
 };
}
function videoPreviewSheet(f){mediaPreviewSheet([f])}
function photoPreviewSheet(files){mediaPreviewSheet(files)}

/* ---------- v22 asal voice/video calls (WebRTC) ----------
   Signaling Supabase Realtime broadcast se: har user apne 'calls:<id>'
   channel par sunta hai. STUN Google ka free hai; TURN nahi hai, is liye
   kuch sakht network (dono taraf mobile data) par call connect na ho to
   saaf message aata hai. App band ho to call nahi aayegi (push sirf
   message ke liye hai) — app khuli ya background mein honi chahiye. */
let call=null,callCh=null;const peerCallChs={};
/* v57: STUN ke saath muft TURN bhi (OpenRelay) — dono taraf mobile data /
   sakht NAT ho to bhi call lagne ke chance bohat barh jate hain.
   Ye muft public TURN hai, kabhi slow/band ho sakta hai (pakki guarantee
   nahi), lekin STUN-akelay se kahin behtar hai. */
const CALL_ICE={iceCandidatePoolSize:10,iceServers:[
 {urls:'stun:stun.l.google.com:19302'},
 {urls:'stun:stun1.l.google.com:19302'},
 {urls:'stun:stun.cloudflare.com:3478'},
 {urls:'turn:openrelay.metered.ca:80',username:'openrelayproject',credential:'openrelayproject'},
 {urls:'turn:openrelay.metered.ca:443',username:'openrelayproject',credential:'openrelayproject'},
 {urls:'turn:openrelay.metered.ca:443?transport=tcp',username:'openrelayproject',credential:'openrelayproject'}]};
function subscribeCallChannel(){
 if(callCh){try{sb.removeChannel(callCh)}catch(e){}}
 const ch=sb.channel('calls:'+me.id);
 callCh=ch;
 ch.on('broadcast',{event:'call'},({payload})=>handleCallSignal(payload))
  .subscribe(st=>{
   if((st==='CHANNEL_ERROR'||st==='TIMED_OUT'||st==='CLOSED')&&callCh===ch&&me)
    setTimeout(()=>{if(me&&callCh===ch)subscribeCallChannel()},3000);
  });
}
function callSend(to,payload){
 payload.from=me.id;
 let rec=peerCallChs[to];
 if(!rec){
  /* v57 asal bug: channel subscribe honay se PEHLE invite/answer/ICE bhej
     diya jata tha aur signal ghayab ho jata tha — call lagti hi nahi thi.
     Ab signal line mein khara rahega, channel tayyar hote hi jayega. */
  const ch=sb.channel('calls:'+to);
  rec={ch,ready:false,queue:[]};peerCallChs[to]=rec;
  ch.subscribe(st=>{
   if(st==='SUBSCRIBED'){rec.ready=true;
    rec.queue.splice(0).forEach(p=>{try{ch.send({type:'broadcast',event:'call',payload:p})}catch(e){}})}
   else if(st==='CHANNEL_ERROR'||st==='TIMED_OUT'){
    rec.ready=false;delete peerCallChs[to];
    try{sb.removeChannel(ch)}catch(e){}
    /* queue walay signal naye channel se dobara bhejo */
    rec.queue.splice(0).forEach(p=>callSend(to,p));
   }});
 }
 if(rec.ready){try{const r=rec.ch.send({type:'broadcast',event:'call',payload});
   if(r&&r.catch)r.catch(()=>{})}catch(e){}}
 else rec.queue.push(payload);
}
/* v59 GupShup jaisi call awaazein (asal GupShup ki recording nahi,
   phone ke andar bani hui tone hai):
   - 'calling'  : banda abhi online nahi mila / jawab nahi aaya — halki
                  ek tone, "Calling…" (offline ka ishara)
   - 'ringing'  : dusre ke phone par ghanti baj rahi hai (ack aa gaya) —
                  do tone wali lambi ring, "Ringing…" (banda online hai)
   - 'incoming' : aane wali call ki ghanti — sur wali dhun + vibration */
function callTone(freqs,at,dur,vol,type){
 const ctx=call._actx;if(!ctx)return;
 const g=ctx.createGain();g.connect(ctx.destination);
 g.gain.setValueAtTime(0.0001,at);
 g.gain.exponentialRampToValueAtTime(vol,at+0.04);
 g.gain.setValueAtTime(vol,Math.max(at+0.04,at+dur-0.08));
 g.gain.exponentialRampToValueAtTime(0.0001,at+dur);
 (Array.isArray(freqs)?freqs:[freqs]).forEach(f=>{
  const o=ctx.createOscillator();o.type=type||'sine';o.frequency.value=f;
  o.connect(g);o.start(at);o.stop(at+dur+0.05);
  (call._ringNodes=call._ringNodes||[]).push(o,g);});
}
function callRingtone(mode){
 if(mode===true)mode='incoming';else if(mode===false)mode='calling';
 if(!call)return;
 if(call._ringMode===mode&&call._ringInt)return; /* wahi awaaz chal rahi hai */
 stopCallRingtone();
 call._ringMode=mode;call._ringNodes=[];
 try{
  call._actx=call._actx||new (window.AudioContext||window.webkitAudioContext)();
  call._actx.resume().catch(()=>{});
 }catch(e){}
 const burst=()=>{
  if(!call||call._ringMode!==mode||!call._actx)return;
  try{
   call._actx.resume().catch(()=>{});
   const t=call._actx.currentTime+0.03;
   if(mode==='incoming'){
    /* ghanti wali dhun: mi-sol-si-sol, phir ruk kar dobara */
    [659.25,783.99,987.77,783.99].forEach((f,i)=>{
     callTone(f,t+i*0.28,0.34,0.14,'triangle');
     callTone(f*2,t+i*0.28,0.2,0.035,'sine');});
    if(navigator.vibrate)navigator.vibrate([300,150,300]);
   }else if(mode==='ringing'){
    /* ringback: 440+480 do tone, 1.6 second baje, phir khamoshi */
    callTone([440,480],t,1.6,0.09,'sine');
   }else{
    /* calling: halki ek tone — banda abhi nahi mila */
    callTone(425,t,0.45,0.06,'sine');
   }
  }catch(e){}
 };
 burst();
 call._ringInt=setInterval(burst,mode==='incoming'?2400:mode==='ringing'?4000:2200);
}
function stopCallRingtone(closeCtx){
 const c=call;
 if(c){if(c._ringInt){clearInterval(c._ringInt);c._ringInt=null}
  c._ringMode=null;
  /* v60: tone ke saaray node foran band + disconnect — call connect honay
     ke baad peeche "tu-tu" wali awaaz bilkul na aaye */
  (c._ringNodes||[]).forEach(o=>{try{o.stop()}catch(e){}try{o.disconnect()}catch(e){}});
  c._ringNodes=[];
  if(closeCtx&&c._actx){try{c._actx.close()}catch(e){}c._actx=null}}
 if(navigator.vibrate)navigator.vibrate(0)}
async function callMedia(kind){
 /* v60 saaf awaaz: echo (apni awaaz wapas), shor aur volume ka utaar
    charhao phone khud theek kare; ek hi channel, taake awaaz dohari
    ya kati hui na aaye */
 const audio={echoCancellation:{ideal:true},noiseSuppression:{ideal:true},
  autoGainControl:{ideal:true},channelCount:{ideal:1}};
 try{return await navigator.mediaDevices.getUserMedia(kind==='video'
  ?{audio,video:{facingMode:'user',width:{ideal:960},height:{ideal:540},frameRate:{ideal:24}}}
  :{audio})}
 catch(e){
  /* kuch phones par size wali shart fail hoti hai — saada tareeqa try karo */
  if(kind==='video'&&e&&(e.name==='OverconstrainedError'||e.name==='NotReadableError')){
   try{return await navigator.mediaDevices.getUserMedia(
    {audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:true})}catch(e2){}
  }
  toast(kind==='video'
   ?'Camera/mic ki ijazat nahi mili. Browser setting mein Camera aur Mic Allow karo '
   :'Mic ki ijazat nahi mili. Browser setting mein Mic Allow karo ');
  return null}
}
function callUi(){
 document.getElementById('callUi')?.remove();
 const p=profiles[call.peer]||{};
 const el=document.createElement('div');el.className='callui';el.id='callUi';
 el.innerHTML=`
  <video id="callRemote" autoplay playsinline></video>
  <div class="callshade"></div>
  <div class="calltop">${av(p,'callav')}
   <div class="callname">${esc(p.name||'Dost')}</div>
   <div class="callstate" id="callState"></div></div>
  <video id="callLocal" autoplay playsinline muted></video>
  <div class="callbtns" id="callBtns"></div>`;
 document.body.append(el);
 if(call.stream){const lv=$('#callLocal');lv.muted=true;lv.volume=0;lv.srcObject=call.stream}
 if(call.remoteStream)$('#callRemote').srcObject=call.remoteStream;
 updateCallUi();
}
function updateCallUi(){
 if(!call)return;
 const st=$('#callState'),btns=$('#callBtns');if(!st||!btns)return;
 const kindTxt=call.kind==='video'?' Video call':' Voice call';
 if(call.state==='incoming')st.innerHTML=kindTxt+' aa rahi hai…';
 else if(call.state==='calling')st.innerHTML='Calling…'+(call._noAck?'<div class="callsub">Banda online nahi lag raha — notification bhej di hai</div>':'');
 else if(call.state==='ringing')st.innerHTML='Ringing…<div class="callsub">Banda online hai, us ke phone par ghanti baj rahi hai</div>';
 else if(call.state==='connecting')st.textContent='Connect ho rahi hai…';
 else st.textContent=kindTxt+' · '+fmtDur((Date.now()-call.startedAt)/1000);
 const local=$('#callLocal');
 if(local)local.style.display=call.kind==='video'&&call.stream?'block':'none';
 const remote=$('#callRemote');
 if(remote)remote.style.opacity=call.kind==='video'&&call.remoteStream?'1':'0';
 if(call.state==='incoming'){
  btns.innerHTML=`<button class="callact reject" id="callReject" aria-label="Call reject karo">${ic('phone',26)}</button>
   <button class="callact accept" id="callAccept" aria-label="Call uthao">${ic('phone',26)}</button>`;
  $('#callReject').onclick=()=>{callSend(call.peer,{type:'reject',callId:call.id});
   endCall('reject')};
  $('#callAccept').onclick=acceptCall;
 }else{
  btns.innerHTML=`
   <button class="callact" id="callMute" aria-label="Mute">${ic(call.muted?'mute':'mic',24)}</button>
   ${call.kind==='video'?`<button class="callact" id="callCam" aria-label="Camera band/chalu">${ic('video',24)}</button>
   <button class="callact" id="callFlip" aria-label="Camera ghumao">${ic('camera',24)}</button>`:''}
   <button class="callact reject" id="callEnd" aria-label="Call band karo">${ic('phone',26)}</button>`;
  $('#callMute').onclick=()=>{call.muted=!call.muted;
   call.stream?.getAudioTracks().forEach(t=>t.enabled=!call.muted);updateCallUi()};
  const cam=$('#callCam');if(cam)cam.onclick=()=>{call.camOff=!call.camOff;
   call.stream?.getVideoTracks().forEach(t=>t.enabled=!call.camOff);updateCallUi()};
  const flip=$('#callFlip');if(flip)flip.onclick=flipCamera;
  $('#callEnd').onclick=()=>{callSend(call.peer,{type:'hangup',callId:call.id});
   endCall(call.state==='active'?'done':'cancelled')};
 }
}
async function flipCamera(){
 if(!call||call.kind!=='video')return;
 call.facing=call.facing==='environment'?'user':'environment';
 try{
  const ns=await navigator.mediaDevices.getUserMedia(
   {video:{facingMode:call.facing,width:{ideal:1280},height:{ideal:720}}});
  const nt=ns.getVideoTracks()[0];
  const sender=call.pc?.getSenders().find(x=>x.track&&x.track.kind==='video');
  if(sender)await sender.replaceTrack(nt);
  call.stream.getVideoTracks().forEach(t=>{t.stop();call.stream.removeTrack(t)});
  call.stream.addTrack(nt);nt.enabled=!call.camOff;
  const local=$('#callLocal');if(local)local.srcObject=call.stream;
 }catch(e){toast('Camera nahi ghuma, dobara try karo ')}
}
function makePc(){
 const pc=new RTCPeerConnection(CALL_ICE);
 call.pc=pc;
 /* v60: har qisam ka sirf EK track — dohra mic track awaaz ko
    goonjdaar / tu-tu kar deta hai */
 const seenKind={};
 call.stream.getTracks().forEach(t=>{
  if(seenKind[t.kind]){try{t.stop()}catch(e){}call.stream.removeTrack(t);return}
  seenKind[t.kind]=1;
  const sender=pc.addTrack(t,call.stream);
  if(t.kind==='audio'){try{const pr=sender.getParameters();
   pr.encodings=(pr.encodings&&pr.encodings.length)?pr.encodings:[{}];
   pr.encodings[0].maxBitrate=40000;pr.encodings[0].priority='high';
   sender.setParameters(pr).catch(()=>{})}catch(e){}}});
 pc.onicecandidate=e=>{if(e.candidate)
  callSend(call.peer,{type:'ice',callId:call.id,candidate:e.candidate.toJSON()})};
 pc.ontrack=e=>{
  if(!call.remoteStream)call.remoteStream=new MediaStream();
  /* v60: ek hi remote stream, har qisam ka ek track — dohra track
     awaaz dohari kar deta hai */
  call.remoteStream.getTracks().filter(t=>t.kind===e.track.kind&&t.id!==e.track.id)
   .forEach(t=>call.remoteStream.removeTrack(t));
  if(!call.remoteStream.getTracks().some(t=>t.id===e.track.id))
   call.remoteStream.addTrack(e.track);
  const r=$('#callRemote');if(r){if(r.srcObject!==call.remoteStream)r.srcObject=call.remoteStream;
   r.muted=false;r.volume=1;r.play().catch(()=>{})}
  updateCallUi()};
 pc.onconnectionstatechange=()=>{
  if(!call||call.pc!==pc)return;
  if(pc.connectionState==='connected'&&call.state!=='active'){
   call.state='active';call.startedAt=Date.now();stopCallRingtone(true);
   clearTimeout(call._timeout);clearInterval(call._inviteInt);
   try{navigator.wakeLock&&navigator.wakeLock.request('screen')
     .then(w=>{if(call)call._wake=w}).catch(()=>{})}catch(e){}
   const rv=$('#callRemote');if(rv){rv.volume=1;rv.play().catch(()=>{})}
   call._timer=setInterval(updateCallUi,1000);updateCallUi();
   if(navigator.vibrate)navigator.vibrate(60);
  }
  if(pc.connectionState==='failed'){
   /* pehle ICE restart se bachane ki koshish, phir haar mano */
   if(call.dir==='out'&&(call._restarts||0)<2){call._restarts=(call._restarts||0)+1;
    (async()=>{try{pc.restartIce();
      const offer=await pc.createOffer({iceRestart:true});
      await pc.setLocalDescription(offer);
      callSend(call.peer,{type:'reoffer',callId:call.id,sdp:pc.localDescription.toJSON()});
     }catch(e){}})();
    return;}
   toast('Call connect nahi hui. WiFi par try karo, mobile data par kabhi kabhi nahi lagti ');
   endCall('failed')}
  if(pc.connectionState==='disconnected'){
   clearTimeout(call._discT);
   call._discT=setTimeout(()=>{if(call&&call.pc===pc&&
    pc.connectionState==='disconnected'){
    toast('Call kat gayi, network kamzor hai ');endCall('done')}},12000)}
  if(pc.connectionState==='connected')clearTimeout(call._discT);
 };
 return pc;
}
async function flushIce(){
 if(!call||!call.pc||!call.pc.remoteDescription)return;
 for(const c of call._iceQueue||[]){
  try{await call.pc.addIceCandidate(c)}catch(e){}}
 call._iceQueue=[];
}
async function startCall(kind){
 if(!view||view.kind!=='chat')
  return toast('Call sirf dost ki private chat se hoti hai ');
 const peer=view.other;
 if(call)return toast('Pehle se call chal rahi hai ');
 if(blocks.includes(peer))return toast('Ye banda blocked hai, call nahi ho sakti');
 if(!friendIds().includes(peer))
  return toast('Call sirf dost ko hoti hai. Pehle dost banao ');
 if(!navigator.mediaDevices?.getUserMedia||typeof RTCPeerConnection==='undefined')
  return toast('Is phone/browser par call nahi ho sakti ');
 const stream=await callMedia(kind);if(!stream)return;
 /* v59 GupShup ki tarah: pehle "Calling…" — jab dusre ke phone se
    ghanti bajne ka jawab (ack) aaye tab "Ringing…" aur ring wali awaaz.
    Ack na aaye to Calling hi rahega = banda online nahi / app band hai. */
 call={id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),
  peer,kind,dir:'out',state:'calling',stream,convId:view.id,
  muted:false,camOff:false,facing:'user',_iceQueue:[]};
 callUi();callRingtone('calling');
 call._ackTimer=setTimeout(()=>{if(call&&call.state==='calling'){
  call._noAck=true;updateCallUi()}},7000);
 try{
  const pc=makePc();
  const offer=await pc.createOffer();
  await pc.setLocalDescription(offer);
  const invite={type:'invite',callId:call.id,kind,sdp:pc.localDescription.toJSON()};
  callSend(peer,invite);
  /* signal gum ho jaye to har 4 second dobara — jawab aate hi band */
  call._inviteInt=setInterval(()=>{if(call&&(call.state==='calling'||call.state==='ringing'))callSend(peer,{...invite})},4000);
  /* app band ho to push notification ke liye (table na ho to khamoshi se skip) */
  try{sb.from('call_invites').insert({caller_id:me.id,callee_id:peer,kind})
    .then(()=>{},()=>{})}catch(e){}
 }catch(e){toast('Call nahi lagi, dobara try karo ');return endCall('failed')}
 call._timeout=setTimeout(()=>{if(call&&(call.state==='calling'||call.state==='ringing')){
  callSend(peer,{type:'hangup',callId:call.id});
  toast(call.state==='ringing'?'Jawab nahi mila ':'Banda online nahi hai, call nahi lagi ');
  endCall('missed')}},45000);
}
async function acceptCall(){
 if(!call||call.state!=='incoming')return;
 stopCallRingtone(true);
 const stream=await callMedia(call.kind);
 if(!stream){callSend(call.peer,{type:'reject',callId:call.id});
  return endCall('reject')}
 call.stream=stream;call.state='connecting';callUi();
 try{
  const pc=makePc();
  await pc.setRemoteDescription(call._offer);
  await flushIce();
  const ans=await pc.createAnswer();
  await pc.setLocalDescription(ans);
  callSend(call.peer,{type:'answer',callId:call.id,sdp:pc.localDescription.toJSON()});
 }catch(e){toast('Call connect nahi hui. WiFi par try karo ');
  callSend(call.peer,{type:'hangup',callId:call.id});endCall('failed')}
}
async function handleCallSignal(p){
 if(!p||p.from===me.id)return;
 if(p.type==='invite'){
  if(call&&call.id===p.callId&&call.dir==='in'){
   /* dobara invite: ghanti pehle se baj rahi hai, caller ko phir bata do
      ke Ringing hai (pehla ack gum ho gaya ho to ye kaam aayega) */
   if(call.state==='incoming')callSend(p.from,{type:'ringing',callId:p.callId});
   return}
  if(call){callSend(p.from,{type:'busy',callId:p.callId});return}
  if(blocks.includes(p.from)||!friendIds().includes(p.from)){
   callSend(p.from,{type:'reject',callId:p.callId});return}
  call={id:p.callId,peer:p.from,kind:p.kind==='video'?'video':'voice',
   dir:'in',state:'incoming',_offer:p.sdp,_iceQueue:[],
   muted:false,camOff:false,facing:'user'};
  /* v59: ghanti bajte hi caller ko ack — us ki screen "Calling…" se
     "Ringing…" ho jayegi, pata chalega banda online hai */
  callSend(p.from,{type:'ringing',callId:p.callId});
  callUi();callRingtone('incoming');
  call._timeout=setTimeout(()=>{if(call&&call.state==='incoming'){
   callSend(p.from,{type:'reject',callId:p.callId});
   toast('Missed '+(call.kind==='video'?'video':'voice')+' call ');
   endCall('missed')}},45000);
  return;
 }
 if(!call||p.callId!==call.id)return;
 if(p.type==='ringing'&&call.dir==='out'){
  /* dusre ke phone par ghanti baj gayi = banda online hai */
  if(call.state==='calling'){call.state='ringing';call._noAck=false;
   clearTimeout(call._ackTimer);updateCallUi();callRingtone('ringing');
   if(navigator.vibrate)navigator.vibrate(40);}
 }else if(p.type==='answer'&&call.dir==='out'){
  if(call.pc&&call.pc.remoteDescription)return; /* jawab pehle mil chuka */
  stopCallRingtone(true);clearInterval(call._inviteInt);clearTimeout(call._ackTimer);
  call.state='connecting';updateCallUi();
  try{await call.pc.setRemoteDescription(p.sdp);await flushIce()}
  catch(e){toast('Call connect nahi hui. WiFi par try karo ');endCall('failed')}
 }else if(p.type==='reoffer'&&call.dir==='in'&&call.pc){
  try{await call.pc.setRemoteDescription(p.sdp);await flushIce();
   const ans=await call.pc.createAnswer();
   await call.pc.setLocalDescription(ans);
   callSend(call.peer,{type:'reanswer',callId:call.id,sdp:call.pc.localDescription.toJSON()});
  }catch(e){}
 }else if(p.type==='reanswer'&&call.dir==='out'&&call.pc){
  try{await call.pc.setRemoteDescription(p.sdp);await flushIce()}catch(e){}
 }else if(p.type==='ice'&&p.candidate){
  if(call.pc&&call.pc.remoteDescription){
   try{await call.pc.addIceCandidate(p.candidate)}catch(e){}}
  else{(call._iceQueue=call._iceQueue||[]).push(p.candidate)}
 }else if(p.type==='reject'){
  toast('Call reject ho gayi ');endCall('rejected');
 }else if(p.type==='busy'){
  toast('Banda pehle se call par hai ');endCall('busy');
 }else if(p.type==='hangup'){
  if(call.state==='incoming')toast('Missed '+(call.kind==='video'?'video':'voice')+' call ');
  else if(call.state==='active')toast('Call khatam ho gayi ');
  endCall(call.state==='active'?'done':'missed');
 }
}
function endCall(how){
 if(!call)return;
 const c=call;
 stopCallRingtone();call=null;
 if(c._ringInt)clearInterval(c._ringInt);
 (c._ringNodes||[]).forEach(o=>{try{o.stop()}catch(e){}});
 if(navigator.vibrate)navigator.vibrate(0);
 clearTimeout(c._timeout);clearTimeout(c._discT);clearTimeout(c._ackTimer);
 clearInterval(c._timer);
 clearInterval(c._inviteInt);
 try{c._wake&&c._wake.release()}catch(e){}
 try{c._actx&&c._actx.close()}catch(e){}
 try{c.pc&&c.pc.close()}catch(e){}
 try{c.stream&&c.stream.getTracks().forEach(t=>t.stop())}catch(e){}
 document.getElementById('callUi')?.remove();
 /* Call ka record chat mein — sirf call karne wala likhta hai, ek hi dafa */
 if(c.dir==='out'&&c.convId){
  let body=null;
  if(how==='done'&&c.startedAt)
   body='[call]'+c.kind+'|'+fmtDur((Date.now()-c.startedAt)/1000);
  else if(how==='rejected'||how==='busy'||how==='missed'||how==='cancelled')
   body='[call]'+c.kind+'|missed';
  if(body)sb.from('messages').insert(
   {conversation_id:c.convId,sender:me.id,body}).then(()=>loadMessages()).catch(()=>{});
 }
}

/* ---------- voice notes v35 (GupShup style) ---------- */
/* Mic daba kar rakho = record, bayein slide = cancel, upar slide = lock
   (haath chhoro, recording chalti rahegi, phir sun kar bhejo/delete). */
let recState=null;
function bindMicButton(btn,inp,sendMsg){
 let downAt=0,sx=0,sy=0,holding=false;
 btn.style.touchAction='none';
 btn.addEventListener('pointerdown',e=>{
  if(inp.value.trim()||recState)return;
  e.preventDefault();holding=true;downAt=Date.now();sx=e.clientX;sy=e.clientY;
  try{btn.setPointerCapture(e.pointerId)}catch(err){}
  btn.classList.add('recording'); /* v91: dabate hi direct start wala feel */
  startVoiceNote(btn);});
 btn.addEventListener('pointermove',e=>{
  if(!holding||!recState)return;
  recState.slide(e.clientX-sx,e.clientY-sy);});
 const up=e=>{
  if(inp.value.trim()){sendMsg();return}
  if(!holding)return;holding=false;
  if(Date.now()-downAt<350&&!recState?.locked){
   /* v38: sirf tap = recording lock, ⏹ dabao to preview (cancel nahi) */
   if(recState)recState.lockNow?.();
   return}
  recState?.release();};
 btn.addEventListener('pointerup',up);
 btn.addEventListener('pointercancel',()=>{holding=false;recState?.release?.()}); /* v38: cancel event par bhi preview, voice ghayab nahi */
 btn.addEventListener('contextmenu',e=>e.preventDefault());
}
/* mic permission baar baar na maange (v91, v94 mein aur pakka).
   Wajah: har recording ke baad stream poori band ho jati thi. Phone par
   agar ijazat "Allow this time" (ek dafa wali) mili ho to stream band
   hote hi ijazat khatam, agli voice par phone dobara Allow maangta tha.
   Hal: mili hui stream thodi der (2 minute) zinda rakho aur agli voice
   mein wohi istemal karo — mic dabate hi direct recording, koi Allow
   wala box nahi. 2 minute koi voice na ho ya app band ho to stream
   khud band ho jati hai. Ijazat pakki "Allow" mili ho to waise bhi
   phone dobara nahi maangta. */
let micStream=null,micReleaseTimer=null;
function micAlive(){return !!micStream&&micStream.getAudioTracks()
 .some(t=>t.readyState==='live')}
function stopMicStream(){clearTimeout(micReleaseTimer);micReleaseTimer=null;
 try{micStream?.getTracks().forEach(t=>t.stop())}catch(e){}
 micStream=null}
function scheduleMicRelease(){clearTimeout(micReleaseTimer);
 /* v94: chat khuli hai to mic stream zinda rakho — agli voice direct
    start, Allow wala box nahi. Chat band ho jaye to 10 minute baad
    khud band. Tawazun: stream zinda ho to phone par mic ka chhota
    nishan dikh sakta hai, lekin recording nahi hoti; chat se bahar
    jate hi ye had lag jati hai taake nishan hamesha na rahe. */
 const check=()=>{if(view&&(view.kind==='chat'||view.kind==='group'||view.kind==='room')
   &&document.visibilityState==='visible'){micReleaseTimer=setTimeout(check,600000);return}
  stopMicStream()};
 micReleaseTimer=setTimeout(check,600000)}
/* Chat khulte hi, agar mic ijazat pehle se pakki mili hai to stream
   khamoshi se tayyar kar lo — mic dabate hi recording direct start.
   Ijazat na mili ho to kuch nahi maangte, box sirf mic dabane par. */
async function warmMicIfGranted(){
 try{if(micAlive()||!navigator.mediaDevices?.getUserMedia)return;
  const q=await navigator.permissions?.query({name:'microphone'});
  if(q&&q.state==='granted'){await getMicStream();scheduleMicRelease()}}catch(e){}}
window.addEventListener('pagehide',stopMicStream);
async function getMicStream(){
 clearTimeout(micReleaseTimer);micReleaseTimer=null;
 if(micAlive())return micStream; /* pehle se mili ijazat — direct start */
 micStream=null;
 try{const q=await navigator.permissions?.query({name:'microphone'});
  if(q&&q.state==='denied'){const e=new Error('mic-denied');
   e.name='NotAllowedError';throw e}}catch(e){
  if(e&&e.message==='mic-denied')throw e; /* query na chale to aage barho */}
 try{micStream=await navigator.mediaDevices.getUserMedia(
   {audio:{echoCancellation:true,noiseSuppression:true}})}
 catch(e){if(e&&(e.name==='OverconstrainedError'||e.name==='NotReadableError'))
   micStream=await navigator.mediaDevices.getUserMedia({audio:true});
  else throw e}
 return micStream}
async function startVoiceNote(btn){
 if(recState)return;
 if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder==='undefined')
  return toast('Is phone par voice note record nahi ho sakta');
 const st={locked:false,dead:false,pending:null};
 st.slide=()=>{};st.release=()=>{st.pending='preview'};
 st.lockNow=()=>{st.pending='lock'};st.cancel=()=>{st.dead=true;if(recState===st)recState=null};
 recState=st;
 let stream;
 try{stream=await getMicStream()}
 catch(e){if(recState===st)recState=null;btn?.classList.remove('recording');
  return toast(e&&e.name==='NotAllowedError'
   ?'Mic band hai. Phone Settings mein GupShup/Chrome ko Mic Allow karo, phir voice direct chalegi'
   :'Mic nahi khula, dobara try karo')}
 if(st.dead){scheduleMicRelease();btn?.classList.remove('recording');return}
 const mime=['audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus','audio/mp4']
  .find(m=>{try{return MediaRecorder.isTypeSupported(m)}catch(e){return false}})||'';
 const rec=new MediaRecorder(stream,mime?{mimeType:mime}:undefined);
 const chunks=[],peaks=[];let secs=0,mode='rec'; /* rec|locked|preview */
 rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
 /* live waveform: asal awaaz ki bulandi */
 let actx=null,analyser=null;
 try{actx=new (window.AudioContext||window.webkitAudioContext)();
  analyser=actx.createAnalyser();analyser.fftSize=512;
  actx.createMediaStreamSource(stream).connect(analyser)}catch(e){}
 const bar=document.createElement('div');bar.className='recbar2';
 bar.innerHTML=`<button class="recpbtn del" id="recCancelBtn" aria-label="Cancel">${ic('trash',21)}</button>
  <span class="recdot"></span><span class="rectime">0:00</span>
  <span class="reclive" id="recLive"></span>
  <button class="recpbtn stop" id="recStopBtn" aria-label="Roko">${ic('stopfill',20)}</button>`;
 const lock=document.createElement('div');lock.className='reclock';lock.innerHTML='<span>▲</span>';
 document.body.append(bar,lock);
 btn?.classList.add('recording');
 const live=bar.querySelector('#recLive'),
  timeEl=bar.querySelector('.rectime');
 const t0=Date.now();
 const tick=setInterval(()=>{
  secs=(Date.now()-t0)/1000;timeEl.textContent=fmtDur(secs);
  if(analyser){const a=new Uint8Array(analyser.frequencyBinCount);
   analyser.getByteTimeDomainData(a);
   let peak=0;for(const v of a)peak=Math.max(peak,Math.abs(v-128)/128);
   peaks.push(Math.min(1,peak*2.2));
   const i=document.createElement('i');
   i.style.height=Math.max(4,Math.round(4+peaks[peaks.length-1]*24))+'px';
   live.append(i);while(live.children.length>34)live.firstChild.remove()}
  if(secs>=300)finish('preview');
 },100);
 const cleanup=()=>{clearInterval(tick);clearInterval(actInt);stopActivity();bar.remove();lock.remove();
  btn?.classList.remove('recording');btn?.style.removeProperty('transform');
  scheduleMicRelease();actx?.close().catch(()=>{}); /* v91: stream zinda, agli voice direct */
  if(recState===st)recState=null};
 const peaksCode=()=>{ /* 30 hisso mein asal waveform, message ke saath jayegi */
  if(!peaks.length)return'';
  return Array.from({length:30},(_,i)=>{
   const seg=peaks.slice(Math.floor(i*peaks.length/30),Math.max(1,Math.floor((i+1)*peaks.length/30)));
   const v=seg.length?Math.max(...seg):0;
   return Math.min(35,Math.round(v*35)).toString(36)}).join('')};
 let action='send';
 const finish=act=>{if(mode==='preview')return;action=act;
  if(rec.state!=='inactive')rec.stop();else rec.onstop&&rec.onstop()};
 bar.querySelector('#recCancelBtn').onclick=()=>finish('cancel');
 bar.querySelector('#recStopBtn').onclick=()=>finish('preview');
 rec.onstop=async()=>{
  const dur=Math.max(1,Math.round(secs));
  if(action==='preview'){return showPreview(dur)}
  cleanup();
  if(action==='cancel')return;
  if(dur<1||!chunks.length)return toast('Voice bohat choti hai, mic daba kar bolo ');
  const type=(mime||'audio/webm').split(';')[0];
  const ext=type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm';
  const file=new File(chunks,'voice-'+Date.now()+'.'+ext,{type});
  sendVoiceOptimistic(file,dur,peaksCode()); /* bubble foran, upload peeche */
 };
 const showPreview=dur=>{
  mode='preview';clearInterval(tick);clearInterval(actInt);stopActivity();lock.remove();
  btn?.classList.remove('recording');
  scheduleMicRelease();actx?.close().catch(()=>{}); /* v91 */
  const type=(mime||'audio/webm').split(';')[0];
  const url=URL.createObjectURL(new Blob(chunks,{type}));
  const bars=[...peaksCode()].map(c=>`<i style="height:${Math.max(4,Math.round(4+parseInt(c,36)/35*24))}px"></i>`).join('');
  bar.className='recbar2 preview';
  bar.id='voicePreviewBar';
  bar.innerHTML=`<button class="recpbtn del" id="recDel" aria-label="Delete">${ic('trash',21)}<small>Delete</small></button>
   <button class="recpbtn play" id="recPlay" aria-label="Suno">${ic('playfill',21)}<small>Suno</small></button>
   <span class="reclive static">${bars||'<i style="height:14px"></i>'.repeat(12)}</span>
   <span class="rectime">${fmtDur(dur)}</span>
   <button class="recpbtn send" id="recSendP" aria-label="Bhejo">${ic('sendfill',21)}<small>Bhejo</small></button>`;
  const keepAlive=setInterval(()=>{if(mode!=='preview'){clearInterval(keepAlive);return}
   if(!document.body.contains(bar))document.body.append(bar)},400);
  const audio=new Audio(url);
  const playBtn=bar.querySelector('#recPlay');
  playBtn.onclick=()=>{if(audio.paused){audio.play();playBtn.innerHTML=ic('pausefill',20)+'<small>Roko</small>'}
   else{audio.pause();playBtn.innerHTML=ic('playfill',21)+'<small>Suno</small>'}};
  const barEls=[...bar.querySelectorAll('.reclive i')],timeEl2=bar.querySelector('.rectime');
  audio.ontimeupdate=()=>{const f=audio.duration?audio.currentTime/audio.duration:0;
   barEls.forEach((el,i)=>el.classList.toggle('played',i/barEls.length<=f));
   timeEl2.textContent=fmtDur(Math.max(0,dur-audio.currentTime))};
  audio.onended=()=>{playBtn.innerHTML=ic('playfill',21)+'<small>Suno</small>';timeEl2.textContent=fmtDur(dur);
   barEls.forEach(el=>el.classList.remove('played'))};
  bar.querySelector('#recDel').onclick=()=>{ /* direct delete, koi confirm/sawal nahi */
   mode='done';clearInterval(keepAlive);audio.pause();URL.revokeObjectURL(url);
   bar.remove();if(recState===st)recState=null}; /* v91: direct delete, koi message nahi */
  bar.querySelector('#recSendP').onclick=async()=>{
   mode='done';clearInterval(keepAlive);
   audio.pause();bar.remove();if(recState===st)recState=null;
   if(!chunks.length)return toast('Voice record nahi hui, dobara try karo ');
   const ext=type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm';
   const file=new File(chunks,'voice-'+Date.now()+'.'+ext,{type});
   URL.revokeObjectURL(url);
   sendVoiceOptimistic(file,dur,peaksCode());};
 };
 st.slide=(dx,dy)=>{
  if(mode!=='rec')return;
  if(dx<-75){finish('preview');return}
  if(dy<-75){ /* lock: haath chhoro, recording chalti rahe */
   mode='locked';st.locked=true;lock.innerHTML='';lock.classList.add('on');
   btn?.classList.remove('recording');btn?.style.removeProperty('transform');
   return}
  if(btn)btn.style.transform=`translate(${Math.min(0,dx)}px,${Math.min(0,dy)}px) scale(1.25)`;
  lock.style.transform=`translateY(${Math.max(-46,Math.min(0,dy))}px)`;
  lock.classList.toggle('near',dy<-40);
};
 st.release=()=>{if(mode==='rec')finish('preview')}; /* v37: release par direct send nahi, preview */
 st.cancel=silent=>{st.dead=true;
  if(mode==='rec'||mode==='locked')finish('cancel');
  else if(mode==='preview'){bar.remove();if(recState===st)recState=null}};
 st.lockNow=()=>{if(mode==='rec')st.slide(0,-100)};
 rec.start();
 sendActivity('recording'); /* v44: dusri taraf  voice record kar raha hai... */
 const actInt=setInterval(()=>sendActivity('recording'),1600);
 if(st.pending==='preview')setTimeout(()=>finish('preview'),450);
 else if(st.pending==='lock')setTimeout(()=>st.lockNow(),50);
}
/* v36: voice optimistic — release par bubble FORAN (), upload background,
   pohanchne par tick. Koi loading screen/toast nahi. */
let pendingVoices=[];
function pendingFor(v){return pendingVoices.filter(x=>x.vkind===v.kind&&x.vid===v.id)}
async function sendVoiceOptimistic(file,dur,peaks){
 const v=view;if(!v)return;
 const blobUrl=URL.createObjectURL(file);
 const item={id:'tmp'+Date.now()+Math.random().toString(36).slice(2,7),
  vkind:v.kind,vid:v.id,body:'[voice]'+blobUrl+'#d='+dur+'&w='+peaks,
  file,dur,peaks,blobUrl,created_at:new Date().toISOString(),state:'sending',realUrl:''};
 pendingVoices.push(item);preloadVoice(blobUrl);
 /* chat list preview bhi foran  Voice message */
 const fake={id:item.id,sender:me.id,body:item.body,created_at:item.created_at,read_at:null,delivered_at:null};
 if(v.kind==='chat')lastByConv[v.id]=fake;
 if(v.kind==='group')lastByGroup[v.id]=fake;
 if(view&&view.kind===v.kind&&view.id===v.id&&$('#msgs'))loadMessages();
 const attempt=async()=>{
  item.state='sending';
  const up=await uploadPhoto(item.file,'voice-');
  if(!up){item.state='failed';if(view&&view.kind===v.kind&&view.id===v.id&&$('#msgs'))loadMessages();
   toast('Voice nahi gayi — bubble par tap karke dobara bhejo ');return}
  item.realUrl=up;preloadVoice(up);
  const ok=await insertMsg('[voice]'+up+'#d='+item.dur+'&w='+item.peaks,v,true);
  if(!ok){item.state='failed';if(view&&view.kind===v.kind&&view.id===v.id&&$('#msgs'))loadMessages();return}
  item.state='sent';
  if(view&&view.kind===v.kind&&view.id===v.id&&$('#msgs'))loadMessages();
  setTimeout(()=>{pendingVoices=pendingVoices.filter(x=>x!==item);
   try{URL.revokeObjectURL(item.blobUrl)}catch(e){}},4000);};
 item.retry=attempt;attempt();
}
/* v57: text/sticker/photo bubble FORAN (), server peeche — GupShup feel.
   Pehle send dabane ke baad server jawab tak kuch nazar nahi aata tha. */
let pendingMsgs=[];
function makePending(body,v0){
 const v=v0||view;
 const item={id:'tmp'+Date.now()+Math.random().toString(36).slice(2,7),
  vkind:v.kind,vid:v.id,body,created_at:new Date().toISOString(),
  state:'sending',realId:null,retryBody:body,progress:null};
 pendingMsgs.push(item);
 const fake={id:item.id,sender:me.id,body,created_at:item.created_at,read_at:null,delivered_at:null};
 if(v.kind==='chat')lastByConv[v.id]=fake;
 if(v.kind==='group')lastByGroup[v.id]=fake;
 refreshPending(item);
 return item;
}
function refreshPending(item){
 if(view&&view.kind===item.vkind&&view.id===item.vid&&$('#msgs'))loadMessages();
}
async function sendOptimistic(body){
 const item=makePending(body);
 const ok=await insertMsg(body,null,false,item);
 if(!ok){item.state='failed';refreshPending(item)}
}
async function insertMsg(body,v0,quiet,pend){
 const v=v0||view;if(!v)return false;
 if(chatLocked(v)){if(!quiet)toast(LANG==='ur'?'Sirf admin message kar sakte hain':'Only admins can send messages');return false}
 if(v.kind==='room'||v.kind==='group')body=cleanBadWords(body);
 const table=v.kind==='chat'?'messages':v.kind==='room'?'room_messages':'group_messages';
 const row=v.kind==='chat'?{conversation_id:v.id,sender:me.id,body}
  :v.kind==='room'?{room_id:v.id,sender:me.id,body}:{group_id:v.id,sender:me.id,body};
 const{data,error}=await sb.from(table).insert(row).select().single();
 if(error){if(!quiet)toast(/row-level|policy|permission/i.test(error.message)?'Message nahi gaya — tum mute ya nikale hue ho sakte ho ':error.message);
  else toast(/row-level|policy|permission/i.test(error.message)?'Voice nahi gayi — tum mute ya nikale hue ho sakte ho ':'Voice nahi gayi ');
  return false}
 if(pend&&data){pend.realId=data.id;pend.state='sent';pend.body=data.body}
 if(view&&view.kind===v.kind&&view.id===v.id&&$('#msgs'))loadMessages();
 return true;
}
let lmBusy=false,lmAgain=false,lastMsgsHtml='',lastMsgsKey='',lastMsgCount=0;
async function loadMessages(){
 if(!view||!$('#msgs'))return;
 if(lmBusy){lmAgain=true;return}
 lmBusy=true;
 try{await loadMessagesInner()}
 finally{lmBusy=false;if(lmAgain){lmAgain=false;loadMessages()}}
}
async function loadMessagesInner(){
 if(!view||!$('#msgs'))return;const v=view;
 if(v.kind==='room'&&iAmBanned('room',v.id)){view=null;tab='rooms';render();toast('Tumhein is room se nikala gaya hai ');return}
 const table=v.kind==='chat'?'messages':v.kind==='room'?'room_messages':'group_messages';
 const col=v.kind==='chat'?'conversation_id':v.kind==='room'?'room_id':'group_id';
 const{data:rawMsgs}=await sb.from(table).select('*').eq(col,v.id).order('created_at',{ascending:false}).limit(300);
 const data=(rawMsgs||[]).slice().reverse(); /* v105 aakhri 300, purane pehle nahi */
 const cleared=+localStorage.getItem('gupshup_clear_'+v.kind+'_'+v.id)||0;
 if(!$('#msgs')||view!==v)return;
 const dmSet=delMeSet();
 let msgs=(data||[]).filter(m=>!blocks.includes(m.sender)&&!dmSet.has(m.id)&&+new Date(m.created_at)>cleared);
 /* v36 pending voice bubbles: asal message aa jaye to pending hatao (duplicate nahi) */
 const realBodies=new Set(msgs.map(m=>m.body));
 pendingVoices=pendingVoices.filter(x=>!(x.state==='sent'&&x.realUrl&&
  [...realBodies].some(b=>b.includes(x.realUrl))));
 const realIds=new Set(msgs.map(m=>m.id));
 pendingMsgs=pendingMsgs.filter(x=>!(x.state==='sent'&&x.realId&&realIds.has(x.realId)));
 const pend=[...pendingFor(v),
   ...pendingMsgs.filter(x=>x.vkind===v.kind&&x.vid===v.id)]
  .map(x=>({id:x.id,sender:me.id,body:x.body,
  created_at:x.created_at,pending:x.state,progress:x.progress,
  read_at:null,delivered_at:null}));
 msgs=await applyDisappearing(v,msgs);
 msgs=[...msgs,...pend].sort((a,b)=>new Date(a.created_at)-new Date(b.created_at));
 lastMsgsData=new Map(msgs.map(m=>[m.id,m]));
 if(msgSel&&msgSel.key!==v.kind+':'+v.id)exitMsgSelect();
 const scope=v.kind==='chat'?'private':v.kind==='room'?'room':'group';
 msgReactions=[];
 const realMsgs=msgs.filter(m=>!m.pending);
 if(reactionsOk&&realMsgs.length){try{const rr=await sb.from('message_reactions').select('*').eq('scope',scope).in('message_id',realMsgs.slice(-150).map(m=>m.id));
   if(rr.error)reactionsOk=false;else msgReactions=rr.data||[];}catch(e){reactionsOk=false}}
 if(!$('#msgs')||view!==v)return;
 const grew=lastMsgsKey===v.kind+':'+v.id&&msgs.length>lastMsgCount;
 let html='',lastDay='',mi=0;
 for(const m of msgs){mi++;
  const day=new Date(m.created_at).toDateString();
  if(day!==lastDay){html+=`<div class="datechip"><span>${dateLabel(m.created_at)}</span></div>`;lastDay=day}
  const mine=m.sender===me.id,p=profiles[m.sender];
  const cr=v.kind==='chat'?callRecord(m.body):null;
  if(cr){html+=`<div class="callrow${grew&&mi===msgs.length?' newmsg':''}"><span class="callpill${cr.missed?' missed':''}"><span class="callic">${ic(cr.kind==='video'?'video':'phone',15)}</span><span>${esc(cr.label)}</span><span class="calltime">${time(m.created_at)}</span></span></div>`;continue}
  const rp=parseReply(m.body);const md=msgMedia(rp?rp.rest:m.body);
  const rx=msgReactions.filter(r=>r.message_id===m.id);
  html+=`<div class="bubrow ${mine?'me':''}${rx.length?' hasreact':''}${grew&&mi===msgs.length?' newmsg':''}"><div class="bub ${mine?'me':'them'}${md&&md.kind!=='voice'?' photo-bub':''}${md&&md.kind==='voice'?' voice-bub '+(mine?'voice-me':'voice-them'):''}${m.pending?' pending-bub':''}" data-mid="${m.id}" data-scope="${scope}" data-sender="${m.sender}"${m.pending?` data-pending="${m.pending}"`:''}>
   ${v.kind!=='chat'&&(!mine||isAdminP(p))?`<div class="sender" data-user="${m.sender}" style="color:${nameColor(m.sender)}">${esc(mine?(LANG==='ur'?'Tum':'You'):(p?.name||'User'))}${ownerBadge(p)}</div>`:''}
   ${rp?`<div class="quoteblock${rp.mid?' quotetap':''}"${rp.mid?` data-quote-mid="${esc(rp.mid)}"`:''}><b>${esc(rp.name)}</b><span>${richText(rp.snip)}</span></div>`:''}${md?mediaBubbleHtml(md,mine,p,m.pending?{id:m.id,state:m.pending,progress:m.progress}:null):mentionHtml((v.kind==='room'||v.kind==='group')?cleanBadWords(rp?rp.rest:m.body):(rp?rp.rest:m.body))}
   <span class="meta">${time(m.created_at)}${m.pending?(m.pending==='failed'?'<span class="ticks failed" title="Nahi gaya, tap karke dobara bhejo"></span>':'<span class="ticks clock" title="Ja raha hai"></span>'):mine?`${tickHtml(m)}`:''}</span>
   ${rx.length?reactPillHtml(rx,m.id,scope):''}
   </div></div>`}
 const box=$('#msgs'),key=v.kind+':'+v.id;
 const finalHtml=html||'<div class="empty">Abhi koi message nahi.<br>Pehla salaam tum karo </div>';
 const unchanged=key===lastMsgsKey&&finalHtml===lastMsgsHtml&&box.children.length;
 if(unchanged){
  /* kuch nahi badla — screen dobara nahi banegi (refresh/flicker khatam) */
 }else{
  const first=key!==lastMsgsKey||!box.children.length;
  const nearBottom=first||box.scrollHeight-box.scrollTop-box.clientHeight<160;
  const lastMine=msgs.length&&msgs[msgs.length-1].sender===me.id;
  const oldTop=box.scrollTop;
  box.innerHTML=finalHtml;
  lastMsgsHtml=finalHtml;lastMsgsKey=key;lastMsgCount=msgs.length;
  saveMsgsCache(key,finalHtml,msgs);
  if(first||nearBottom||lastMine){
   if(first)box.scrollTop=box.scrollHeight;
   else box.scrollTo({top:box.scrollHeight,behavior:'smooth'});
   document.getElementById('newMsgPill')?.remove();
  }else{
   box.scrollTop=oldTop; /* purane message parh rahe ho to wahin raho */
   if(grew&&!document.getElementById('newMsgPill')){
    const pill=document.createElement('button');
    pill.id='newMsgPill';pill.className='newmsgpill';
    pill.textContent=' Naya message';
    pill.onclick=()=>{box.scrollTo({top:box.scrollHeight,behavior:'smooth'});pill.remove()};
    box.parentElement.append(pill);
    box.addEventListener('scroll',()=>{
     if(box.scrollHeight-box.scrollTop-box.clientHeight<160)pill.remove()},{passive:true});
   }
  }
 }
 if(!unchanged){
 document.querySelectorAll('[data-user]').forEach(el=>el.onclick=()=>userSheet(el.dataset.user,(v.kind==='room'||v.kind==='group')?{scope:v.kind,id:v.id}:null));
 bindMediaBubbles();
 document.querySelectorAll('.bub[data-pending="failed"],.bub[data-pending="cancelled"]').forEach(el=>{
  el.onclick=async e=>{if(e.target.closest('.voiceplay,.voicespeed,.voicebars,[data-upretry],[data-updelete],[data-upcancel]'))return;
   const it=pendingVoices.find(x=>x.id===el.dataset.mid);
   if(it&&it.retry)return it.retry();
   const pm=pendingMsgs.find(x=>x.id===el.dataset.mid);
   if(pm&&pm.retryMedia)return pm.retryMedia();
   if(pm&&pm.retryBody){pm.state='sending';refreshPending(pm);
    const ok=await insertMsg(pm.retryBody,{kind:pm.vkind,id:pm.vid},false,pm);
    if(!ok){pm.state='failed';refreshPending(pm)}}}});
 bindReactions();bindMsgTaps();paintPinBar();
 paintMsgSel();
 }
 markDelivered();
 if(v.kind==='chat'&&settings().privacy.readReceipts!==false)
  sb.from('messages').update({read_at:new Date().toISOString()})
   .eq('conversation_id',v.id).neq('sender',me.id).is('read_at',null).then(()=>{});
}

/* ---------- v63: GupShup jaisa message select + delete ----------
   Message ko daba kar rakho (long-press) = select ho jayega, upar wali
   patti mein count + reply/copy/delete/react aayega. Select mode mein
   dusre message tap karo to woh bhi select/unselect honge.
   Delete dabao to GupShup ki tarah poochha jayega:
   - Sab ke liye delete (Delete for everyone): sirf apne bheje message
     (Owner room/group mein kisi ka bhi) — server se delete + media file
     bhi saaf, kisi ko show nahi hoga.
   - Sirf mere liye delete (Delete for me): sirf is phone par chhup
     jayega (chat list preview mein bhi nahi aayega), dusre ke paas rahega. */
let msgSel=null,replyToMsg=null,lastMsgsData=new Map();
/* chat khulte hi purane message cache se foran, naye peeche refresh */
function saveMsgsCache(key,html,msgs){
 if(!html||html.length>180000)return;
 try{const all=JSON.parse(localStorage.getItem('gupshup_msgs_cache')||'{}');
  all[key]={html,msgs:msgs.filter(m=>!m.pending).slice(-60),at:Date.now()};
  const keys=Object.keys(all).sort((a,b)=>all[b].at-all[a].at);
  keys.slice(8).forEach(k=>delete all[k]);
  localStorage.setItem('gupshup_msgs_cache',JSON.stringify(all))}catch(e){}}
function paintCachedMsgs(v){
 try{const all=JSON.parse(localStorage.getItem('gupshup_msgs_cache')||'{}');
  const c=all[v.kind+':'+v.id],box=$('#msgs');
  if(!c||!box||!c.html)return;
  const dm=delMeSet();
  lastMsgsData=new Map((c.msgs||[]).filter(m=>!dm.has(m.id)).map(m=>[m.id,m]));
  box.innerHTML=c.html;
  box.querySelectorAll('.bub[data-mid]').forEach(b=>{
   if(dm.has(b.dataset.mid))b.closest('.bubrow')?.remove()});
  lastMsgsKey=v.kind+':'+v.id;lastMsgsHtml=c.html;
  lastMsgCount=(c.msgs||[]).length;
  box.scrollTop=box.scrollHeight;
  document.querySelectorAll('[data-user]').forEach(el=>el.onclick=()=>
   userSheet(el.dataset.user,(v.kind==='room'||v.kind==='group')?{scope:v.kind,id:v.id}:null));
  bindMediaBubbles();bindReactions();bindMsgTaps();
 }catch(e){}}
function delMeSet(){try{return new Set(JSON.parse(localStorage.getItem('gupshup_delme')||'[]'))}catch(e){return new Set()}}
function addDelMe(ids){const s=delMeSet();ids.forEach(id=>s.add(id));
 try{localStorage.setItem('gupshup_delme',JSON.stringify([...s].slice(-2000)))}catch(e){}}
function parseReply(body){
 /* v78: [reply]naam|snip|message-id — id se asal message par scroll hota hai.
    Purane reply (bina id) bhi chalte hain. */
 const m=/^\[reply\]([^|\n]{1,60})\|([^|\n]{0,120})(?:\|([^\n]{0,60}))?\n([\s\S]*)$/.exec(String(body||''));
 return m?{name:m[1],snip:m[2],mid:m[3]||'',rest:m[4]}:null}
/* v109: message mein link auto-detect — tap karo to direct khule.
   Bahar ka link (TikTok/YouTube waghera) nayi jagah khulta hai, phone
   par woh app ho to seedha app khul jati hai, warna browser.
   GupShup ka apna link (?video= ?status= ?user=) andar hi sahi
   screen par khulta hai, app se bahar nahi phenkta. */
const URL_RE=/([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}|https?:\/\/[^\s<>"']+|www\.[^\s<>"']+|(?:[a-z0-9-]+\.)+(?:com|net|org|pk|io|me|co|app|tv|gg|info|xyz|site|online|link)(?:\/[^\s<>"']*)?)/gi;
function linkHtml(raw){
 let url=raw,trail='';
 while(/[.,;:!?]$/.test(url)){trail=url.slice(-1)+trail;url=url.slice(0,-1)}
 while(url.endsWith(')')&&!url.includes('(')){trail=')'+trail;url=url.slice(0,-1)}
 while(url.endsWith(']')&&!url.includes('[')){trail=']'+trail;url=url.slice(0,-1)}
 if(!url)return esc(raw);
 const href=/^https?:\/\//i.test(url)?url:/^[^\s@]+@[^\s@]+$/.test(url)?'mailto:'+url:'https://'+url;
 let deep='';
 try{const u=new URL(href);
  if(u.host===location.host&&u.pathname.startsWith(location.pathname.replace(/index\.html$/,''))){
   const q=u.searchParams;
   if(q.get('video'))deep='video:'+q.get('video');
   else if(q.get('status'))deep='status:'+q.get('status');
   else if(q.get('user'))deep='user:'+q.get('user').toLowerCase();
  }}catch(e){}
 if(deep)return `<a class="msglink" href="${esc(href)}" data-deep="${esc(deep)}">${esc(url)}</a>${esc(trail)}`;
 return `<a class="msglink" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(url)}</a>${esc(trail)}`;
}
function richText(text){
 const s=String(text??'');let out='',last=0,m;
 URL_RE.lastIndex=0;
 const mentionPart=t=>esc(t).replace(/@([A-Za-z0-9_]{3,30})/g,(mm,u)=>{
  const p=Object.values(profiles).find(x=>x.username&&x.username.toLowerCase()===u.toLowerCase());
  return p?`<span class="mention${p.id===me?.id?' me':''}" data-mention="${p.id}">@${esc(p.username)}</span>`:mm});
 while((m=URL_RE.exec(s))){
  out+=mentionPart(s.slice(last,m.index))+linkHtml(m[0]);
  last=m.index+m[0].length;
 }
 out+=mentionPart(s.slice(last));
 return out;
}
function mentionHtml(text){return richText(text)}
async function openDeepLink(deep){
 const[kind,id]=[deep.slice(0,deep.indexOf(':')),deep.slice(deep.indexOf(':')+1)];
 if(kind==='video'){tab='videos';view=null;feedMode='foryou';feedQ='';feedFocusId=id;
  await loadFeed();
  if(!feedVideos.some(v=>v.id===id)){
   try{const{data}=await sb.from('videos').select('*').eq('id',id).maybeSingle();
    if(data&&canSeeVideo(data)&&!blocks.includes(data.user_id))feedVideos.unshift(data)}catch(e){}}
  feedLoaded=true;renderVideos()}
 else if(kind==='status'){tab='status';view=null;render();
  if(profiles[id]&&!blocks.includes(id))openStatus(id)}
 else if(kind==='user'){
  const pu=Object.values(profiles).find(x=>(x.username||'').toLowerCase()===id);
  if(pu)openCreatorProfile(pu.id);else toast('Koi banda nahi mila')}
}
document.addEventListener('click',e=>{
 const a=e.target.closest&&e.target.closest('a.msglink');
 if(!a)return;
 if(typeof msgSel!=='undefined'&&msgSel){e.preventDefault();return}
 e.stopPropagation();
 if(a.dataset.deep){e.preventDefault();openDeepLink(a.dataset.deep)}
},true);
async function scrollToMsg(mid){
 const bub=document.querySelector(`.bub[data-mid="${CSS.escape(String(mid))}"]`);
 if(!bub){
  if(view&&(view.kind==='room'||view.kind==='group')){
   try{
    const table=view.kind==='room'?'room_messages':'group_messages';
    const{data}=await sb.from(table).select('*').eq('id',mid).maybeSingle();
    if(data){
     const p=profiles[data.sender];
     sheet(`<h3>Pinned message</h3>
      <p class="small muted">${esc(p?.name||'User')} · ${listTime(data.created_at)} ${time(data.created_at)}</p>
      <p style="line-height:1.7">${esc(msgPlainText(data.body))}</p>
      <button class="btn ghost" id="pinMsgClose" style="margin-top:12px">Band Karo</button>`,
      ()=>{$('#pinMsgClose').onclick=closeSheet});
     return;
    }
   }catch(e){}
  }
  return toast('Asal message nahi mila — purana ya delete ho gaya hai');
 }
 bub.scrollIntoView({behavior:'smooth',block:'center'});
 bub.classList.remove('flash');void bub.offsetWidth;bub.classList.add('flash');
 setTimeout(()=>bub.classList.remove('flash'),1700)}
function bindMsgTaps(){
 document.querySelectorAll('[data-quote-mid]').forEach(el=>el.onclick=e=>{
  if(msgSel)return;e.stopPropagation();scrollToMsg(el.dataset.quoteMid)});
 document.querySelectorAll('[data-mention]').forEach(el=>el.onclick=e=>{
  if(msgSel)return;e.stopPropagation();
  userSheet(el.dataset.mention,view&&(view.kind==='room'||view.kind==='group')?{scope:view.kind,id:view.id}:null)});}
/* v78: room mein @ likho to logon ki list aaye, tap = @username lag jaye */
function paintMentionBox(inp){
 const box=$('#mentionBox');if(!box)return;
 if(!view||(view.kind!=='room'&&view.kind!=='group')){box.innerHTML='';return}
 const upto=inp.value.slice(0,inp.selectionStart??inp.value.length);
 const m=/(?:^|\s)@([A-Za-z0-9_]*)$/.exec(upto);
 if(!m){box.innerHTML='';return}
 const q=m[1].toLowerCase();
 const pool=view.kind==='group'
  ?(groupMembers[view.id]||[]).map(m=>profiles[m.user_id]).filter(Boolean)
  :roomMembersList(view.id);
 const mem=pool.filter(p=>p.id!==me.id&&p.username
  &&(privOf(p).mentions!=='koi')
  &&(privOf(p).mentions!=='dost'||relState(p.id)==='friend')
  &&(p.username.toLowerCase().includes(q)||p.name.toLowerCase().includes(q))).slice(0,6);
 if(!mem.length){box.innerHTML='';return}
 box.innerHTML=`<div class="mentionbox">${mem.map(p=>
  `<button class="mentionrow" data-muser="${esc(p.username)}">${av(p,'sm')}
   <span class="grow"><b>${esc(p.name)}</b><small>@${esc(p.username)}</small></span></button>`).join('')}</div>`;
 box.querySelectorAll('[data-muser]').forEach(b=>b.onmousedown=e=>{
  e.preventDefault();
  const cur=inp.value,pos=inp.selectionStart??cur.length;
  const before=cur.slice(0,pos).replace(/@([A-Za-z0-9_]*)$/,'@'+b.dataset.muser+' ');
  inp.value=before+cur.slice(pos);
  box.innerHTML='';inp.focus();
  inp.setSelectionRange(before.length,before.length);
  inp.dispatchEvent(new Event('input'))});}
/* v78: Owner pinned message — room ke upar chipka rahe, tap = asal message */
function roomPin(){
 if(!view||view.kind!=='room')return null;
 try{const p=JSON.parse(roomMeta[view.id]?.pinned||'null');
  return p&&p.mid?p:null}catch(e){return null}}
const ROOM_TOPICS=[
 ['Aaj tumhare sheher mein sab se achi baat kya hui?','What was the best thing in your city today?'],
 ['Chai ya coffee? Aur kyun?','Tea or coffee? And why?'],
 ['Apne sheher ki ek khaas jagah batao jo sab ko dekhni chahiye','Name one special place in your city everyone should see'],
 ['Aaj ka din ek lafz mein kaisa tha?','Describe your day in one word'],
 ['Bachpan ki sab se pyari yaad kya hai?','What is your sweetest childhood memory?'],
 ['Agar kal chhutti mil jaye to kya karo ge?','If you got a day off tomorrow, what would you do?'],
 ['Tumhari pasandeeda khana dish kaunsi hai?','What is your favourite dish?'],
 ['Ek achi film ya drama ka naam batao','Recommend a good film or drama'],
 ['Subah jaldi uthna ya raat der tak jagna?','Early mornings or late nights?'],
 ['Apne sheher mein kya behtar hona chahiye?','What should improve in your city?'],
 ['Aaj kis baat par hansi aayi?','What made you laugh today?'],
 ['Dost ke saath sab se mazay wala din kaunsa tha?','What was your most fun day with a friend?'],
 ['Barish pasand hai ya dhoop?','Rain or sunshine?'],
 ['Ek hunar jo tum seekhna chahte ho?','One skill you want to learn?']];
function roomTopic(){
 const d=new Date();const n=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5);
 const t=ROOM_TOPICS[n%ROOM_TOPICS.length];
 return LANG==='ur'?t[0]:t[1];}
function paintPinBar(){
 const bar=$('#pinBar');if(!bar)return;
 const pin=roomPin();
 const topicHtml=view&&view.kind==='room'
  ?`<div class="pinbar topicbar" id="topicBarIn"><span class="pinic">💬</span>
   <span class="grow"><b>${LANG==='ur'?'Aaj ka topic':'Today\'s topic'}</b><small>${esc(roomTopic())}</small></span></div>`:'';
 if(!pin){bar.innerHTML=topicHtml;
  const tb=$('#topicBarIn');if(tb)tb.onclick=()=>{$('#msgIn')?.focus()};
  return}
 bar.innerHTML=topicHtml+`<div class="pinbar" id="pinBarIn"><span class="pinic"></span>
  <span class="grow"><b>${esc(pin.name||'Pinned message')}</b><small>${richText(pin.snip||'')}</small></span>
  ${iAmAdmin()?'<button class="iconbtn pinx" id="pinX" aria-label="Pin hatao">'+ic('x',18)+'</button>':''}</div>`;
 $('#pinBarIn').onclick=()=>scrollToMsg(pin.mid);
 const tb2=$('#topicBarIn');if(tb2)tb2.onclick=()=>{$('#msgIn')?.focus()};
 const x=$('#pinX');if(x)x.onclick=async e=>{e.stopPropagation();await setRoomPin(null)}}
async function setRoomPin(pin){
 const v=view;if(!v||v.kind!=='room')return false;
 const val=pin?JSON.stringify(pin):null;
 const kind=v.id==='pakistan'?'country':v.id==='world'?'world':'city';
 const{data,error}=await sb.from('rooms')
  .upsert({id:v.id,title:roomMeta[v.id]?.title||v.title,kind,pinned:val})
  .select();
 if(error||!data?.length){
  toast(' Pin wala control abhi on ho raha hai, thodi der baad try karo');return false}
 roomMeta[v.id]={...(roomMeta[v.id]||{}),pinned:val};
 paintPinBar();return true}
async function pinSelected(){
 const one=selMsgs();if(one.length!==1)return;
 const m=one[0],p=profiles[m.sender];
 const ok=await setRoomPin({mid:m.id,
  name:m.sender===me.id?'Tum':(p?.name||'User'),
  snip:msgPlainText(m.body).slice(0,90)});
 if(ok){exitMsgSelect();toast(' Message pin ho gaya — sab ko room ke upar dikhega')}}
function msgPlainText(body){
 const rp=parseReply(body);if(rp)body=rp.rest;
 const md=msgMedia(body);
 if(md)return md.kind==='sticker'?decodeURIComponent(md.url):(md.caption||mediaLabel(body));
 return String(body||'')}
function enterMsgSelect(bub){
 if(!view)return;
 const key=view.kind+':'+view.id;
 if(!msgSel||msgSel.key!==key)msgSel={key,scope:bub.dataset.scope,ids:new Set()};
 msgSel.ids.add(bub.dataset.mid);
 showSelBar();paintMsgSel();
 openReactBar(bub); /* GupShup ki tarah emoji react bhi saath aata hai */
}
function toggleMsgSelect(bub){
 if(!msgSel)return enterMsgSelect(bub);
 const id=bub.dataset.mid;
 if(msgSel.ids.has(id))msgSel.ids.delete(id);else msgSel.ids.add(id);
 closeReactBar();
 if(!msgSel.ids.size)return exitMsgSelect();
 paintMsgSel();
}
function exitMsgSelect(){
 msgSel=null;closeReactBar();
 $('#selbar')?.remove();
 document.querySelectorAll('.bubrow.sel').forEach(r=>r.classList.remove('sel'));
 document.querySelectorAll('.selcheck').forEach(el=>el.remove());
}
function selMsgs(){return msgSel?[...msgSel.ids].map(id=>lastMsgsData.get(id)).filter(Boolean):[]}
function showSelBar(){
 $('#selbar')?.remove();
 const bar=document.createElement('div');bar.id='selbar';bar.className='selbar';
 bar.innerHTML=`<button class="selbtn" id="selBack" aria-label="Band karo">${ic('back',24)}</button>
  <span class="selcount" id="selCount">1</span>
  <span class="selsp"></span>
  <button class="selbtn" id="selReply" aria-label="Reply">${ic('reply',24)}</button>
  <button class="selbtn" id="selDel" aria-label="Delete">${ic('trash',24)}</button>
  <button class="selbtn" id="selCopy" aria-label="Copy">${ic('copy',23)}</button>
  <button class="selbtn" id="selReact" aria-label="React">${ic('emoji',24)}</button>
  <button class="selbtn" id="selStar" aria-label="Star">${ic('star',23)}</button>
  ${view&&view.kind==='room'&&iAmAdmin()?`<button class="selbtn" id="selPin" aria-label="Pin karo">${ic('pin',23)}</button>`:''}`;
 document.body.append(bar);
 $('#selBack').onclick=exitMsgSelect;
 $('#selDel').onclick=selDeleteSheet;
 $('#selCopy').onclick=copySelected;
 $('#selReply').onclick=replySelected;
 const sp=$('#selPin');if(sp)sp.onclick=pinSelected;
 const sst=$('#selStar');if(sst)sst.onclick=toggleStarSelected;
 $('#selReact').onclick=()=>{
  const one=selMsgs();if(one.length!==1)return;
  const bub=document.querySelector(`.bub[data-mid="${one[0].id}"]`);
  if(bub)openReactBar(bub)};
}
function paintMsgSel(){
 if(!msgSel)return;
 document.querySelectorAll('.bub[data-mid]').forEach(bub=>{
  const on=msgSel.ids.has(bub.dataset.mid);
  bub.closest('.bubrow')?.classList.toggle('sel',on);
  bub.querySelector('.selcheck')?.remove();
 });
 const n=msgSel.ids.size,one=n===1;
 const c=$('#selCount');if(c)c.textContent=n;
 ['selReply','selCopy','selReact','selPin','selStar'].forEach(id=>{
  const b=document.getElementById(id);
  if(b){b.disabled=!one;b.style.opacity=one?'1':'.35'}});
}
async function copySelected(){
 const one=selMsgs();if(one.length!==1)return;
 const txt=msgPlainText(one[0].body);
 exitMsgSelect();
 try{await navigator.clipboard.writeText(txt);toast('Copy ho gaya ')}
 catch(e){toast('Copy nahi hua, dobara try karo')}
}
function replySelected(){
 const one=selMsgs();if(one.length!==1)return;
 const m=one[0],p=profiles[m.sender];
 replyToMsg={name:m.sender===me.id?'Tum':(p?.name||'User'),
  snip:msgPlainText(m.body).slice(0,90),mid:m.id};
 exitMsgSelect();paintReplyBar();
 $('#msgIn')?.focus();
}
function paintReplyBar(){
 const box=$('#replyBar');if(!box)return;
 if(!replyToMsg){box.innerHTML='';return}
 box.innerHTML=`<div class="replybar"><div class="quoteblock grow">
  <b>${esc(replyToMsg.name)}</b><span>${esc(replyToMsg.snip)}</span></div>
  <button class="iconbtn" id="replyX" aria-label="Reply band karo">${ic('x',20)}</button></div>`;
 $('#replyX').onclick=()=>{replyToMsg=null;paintReplyBar()};
}
function waDialog(title,options){
 /* v64: asal GupShup jaisa darmiyan wala dialog — neeche se sheet NAHI.
    Options right side par hare bare harfon mein, jaise GupShup mein hota hai. */
 closeSheet();
 const m=document.createElement('div');m.className='wadim';m.id='modal';
 m.innerHTML=`<div class="wadialog" role="alertdialog" aria-label="${esc(title)}">
  <div class="watitle">${esc(title)}</div>
  <div class="waopts">${options.map((o,i)=>
   `<button class="waopt" data-waopt="${i}">${esc(o.label)}</button>`).join('')}</div></div>`;
 document.body.append(m);
 m.onclick=e=>{if(e.target===m)closeSheet()};
 m.querySelectorAll('[data-waopt]').forEach(b=>b.onclick=()=>{
  const o=options[+b.dataset.waopt];closeSheet();if(o.onClick)o.onClick()});
}
function selDeleteSheet(){
 const list=selMsgs();if(!list.length)return exitMsgSelect();
 const scope=msgSel.scope;
 const canEveryone=list.every(m=>m.sender===me.id)
  ||(iAmAdmin()&&scope!=='private');
 const n=list.length;
 const opts=[];
 if(canEveryone)opts.push({label:'DELETE FOR EVERYONE',onClick:async()=>{
   const table=scope==='room'?'room_messages':scope==='group'?'group_messages':'messages';
   const ids=list.map(m=>m.id);
   let q=sb.from(table).delete().in('id',ids);
   if(!(iAmAdmin()&&scope!=='private'))q=q.eq('sender',me.id);
   const{error}=await q;
   if(error)return adminFail(error);
   try{await sb.from('message_reactions').delete().eq('scope',scope).in('message_id',ids)}catch(e){}
   await removeMsgMedia(list);
   exitMsgSelect();
   lastMsgsHtml='';loadMessages();loadAll().then(()=>{if(!view)render()})}});
 opts.push({label:'DELETE FOR ME',onClick:()=>{
   addDelMe(list.map(m=>m.id));exitMsgSelect();
   lastMsgsHtml='';loadMessages();loadAll().then(()=>{if(!view)render()})}});
 opts.push({label:'CANCEL'});
 waDialog(n===1?'Delete message?':`Delete ${n} messages?`,opts);
}

/* ---------- message emoji reactions (v23) ---------- */
const REACT_QUICK=['❤️','😂','😮','😢','🙏','👍','🔥'];
const REACT_MORE=['😍','🥰','😎','🤔','😡','👏','🎉','💯','😴','🤲','💚','⭐','👌','🙌','😅','🥲','😱','🤣','❤️‍🔥','🫡'];
function reactPillHtml(rx,mid,scope){
 const counts={};rx.forEach(r=>counts[r.emoji]=(counts[r.emoji]||0)+1);
 const ems=Object.keys(counts);
 const mine=rx.some(r=>r.user_id===me.id);
 return `<button class="reactpill${mine?' mine':''}" data-reactpill="${mid}" data-scope="${scope}" aria-label="Reactions">${ems.slice(0,3).join('')}${rx.length>1?`<span>${rx.length}</span>`:''}</button>`;
}
function closeReactBar(){$('#reactbar')?.remove();$('#reactoverlay')?.remove()}
function openReactBar(bub){
 closeReactBar();
 const mid=bub.dataset.mid,scope=bub.dataset.scope;
 const myRx=msgReactions.find(r=>r.message_id===mid&&r.user_id===me.id);
 const ov=document.createElement('div');ov.id='reactoverlay';ov.className='reactoverlay';
 ov.onclick=closeReactBar;document.body.append(ov);
 const bar=document.createElement('div');bar.id='reactbar';bar.className='reactbar';
 const own=bub.dataset.sender===me.id;
 bar.innerHTML=REACT_QUICK.map(e=>`<button class="reactemo${myRx?.emoji===e?' on':''}" data-emo="${e}">${e}</button>`).join('')
  +`<button class="reactemo more" id="reactMore" aria-label="Aur emoji">+</button>`;
 document.body.append(bar);
 const r=bub.getBoundingClientRect(),bw=bar.offsetWidth,bh=bar.offsetHeight;
 let x=Math.min(Math.max(8,r.left+r.width/2-bw/2),innerWidth-bw-8);
 let y=r.top-bh-10;if(y<70)y=r.bottom+10;
 bar.style.left=x+'px';bar.style.top=y+'px';
 bar.querySelectorAll('[data-emo]').forEach(b=>b.onclick=()=>{closeReactBar();setReaction(mid,scope,b.dataset.emo)});
 bar.querySelector('#reactMore').onclick=()=>{closeReactBar();
  sheet(`<h3>Emoji Chuno</h3><div class="reactgrid">${[...REACT_QUICK,...REACT_MORE].map(e=>
   `<button class="reactemo big${myRx?.emoji===e?' on':''}" data-emo2="${e}">${e}</button>`).join('')}</div>`,()=>{
   document.querySelectorAll('[data-emo2]').forEach(b=>b.onclick=()=>{closeSheet();setReaction(mid,scope,b.dataset.emo2)})})};
}
async function setReaction(mid,scope,emoji){
 if(!reactionsOk)return toast(' Emoji reaction jald aa raha hai');
 const prev=msgReactions.slice();
 const myRx=msgReactions.find(r=>r.message_id===mid&&r.user_id===me.id);
 const removing=myRx&&myRx.emoji===emoji;
 msgReactions=msgReactions.filter(r=>!(r.message_id===mid&&r.user_id===me.id));
 if(!removing)msgReactions.push({message_id:mid,scope,user_id:me.id,emoji,created_at:new Date().toISOString()});
 if(navigator.vibrate)navigator.vibrate(25);
 refreshReactPills();
 const q=removing?sb.from('message_reactions').delete().eq('message_id',mid).eq('user_id',me.id)
  :sb.from('message_reactions').upsert({message_id:mid,scope,user_id:me.id,emoji},{onConflict:'message_id,user_id'});
 const{error}=await q;
 if(error){msgReactions=prev;reactionsOk=false;refreshReactPills();toast(' Emoji reaction jald aa raha hai')}
}
function refreshReactPills(){
 document.querySelectorAll('.bub[data-mid]').forEach(bub=>{
  const rx=msgReactions.filter(r=>r.message_id===bub.dataset.mid);
  bub.querySelector('.reactpill')?.remove();
  bub.closest('.bubrow')?.classList.toggle('hasreact',!!rx.length);
  if(rx.length)bub.insertAdjacentHTML('beforeend',reactPillHtml(rx,bub.dataset.mid,bub.dataset.scope));
 });
 bindReactPills();
}
function bindReactPills(){
 document.querySelectorAll('[data-reactpill]').forEach(el=>el.onclick=e=>{
  e.stopPropagation();
  const rx=msgReactions.filter(r=>r.message_id===el.dataset.reactpill);
  sheet(`<h3>Reactions (${rx.length})</h3>${rx.map(r=>{const p=profiles[r.user_id];
   return `<div class="row" style="padding-left:0;padding-right:0">${av(p)}
    <div class="grow"><div class="name">${r.user_id===me.id?'Tum':esc(p?.name||'User')}</div>
    <div class="preview">@${esc(p?.username||'')}</div></div>
    <span style="font-size:24px">${esc(r.emoji)}</span></div>`}).join('')}`)});
}
function bindReactions(){
 bindReactPills();
 document.querySelectorAll('.bub[data-mid]:not([data-pending])').forEach(bub=>{
  let timer=null,sx=0,sy=0,fired=false;
  const cancel=()=>{clearTimeout(timer);timer=null};
  bub.addEventListener('pointerdown',e=>{
   if(e.target.closest('.reactpill'))return;
   sx=e.clientX;sy=e.clientY;fired=false;cancel();
   timer=setTimeout(()=>{fired=true;if(navigator.vibrate)navigator.vibrate(35);msgLongPress(bub)},450);
  });
  bub.addEventListener('pointermove',e=>{if(Math.hypot(e.clientX-sx,e.clientY-sy)>12)cancel()});
  ['pointerup','pointercancel','pointerleave'].forEach(ev=>bub.addEventListener(ev,cancel));
  bub.addEventListener('contextmenu',e=>{e.preventDefault();if(navigator.vibrate)navigator.vibrate(35);msgLongPress(bub)});
  bub.addEventListener('click',e=>{
   if(fired){e.preventDefault();e.stopPropagation();fired=false;return}
   if(msgSel){e.preventDefault();e.stopPropagation();toggleMsgSelect(bub)}},true);
 });
}
/* ---------- group info ---------- */
function groupInfoView(){
 const v=view,g=groups.find(x=>x.id===v.id);if(!g)return;
 view={kind:'groupinfo',id:g.id,title:g.name};
 const mem=groupMembers[g.id]||[];
 const myMem=mem.find(m=>m.user_id===me.id);
 app.innerHTML=`<div class="chathead"><button class="iconbtn" id="backBtn">${ic('back',23)}</button>
 <div class="grow" style="padding-left:4px"><div class="nm">Group info</div></div></div>
 <div class="main">
 <div style="text-align:center;padding:20px 16px 8px">${gav(g,'lg')}
 <div style="font-size:22px;font-weight:600;margin-top:10px">${esc(g.name)}</div>
 <div class="muted small">Group · ${mem.length} members</div>
 ${descClean(g.description)?`<p style="margin:10px 0 0">${esc(descClean(g.description))}</p>`:''}</div>
 <h4 style="padding-left:14px">${mem.length} members</h4>
 <button class="row" id="addMem"><div class="av grp" style="background:var(--grn);color:#fff">${ic('adduser',24)}</div>
 <div class="grow"><div class="name">Add member</div></div></button>
 ${mem.map(m=>{const p=profiles[m.user_id];if(!p)return '';
  const canRemove=(iAmAdmin()||g.owner===me.id)&&p.id!==me.id&&p.id!==g.owner&&!isAdminP(p);
  return `<div class="row" data-user="${p.id}" style="cursor:pointer">${av(p)}<div class="grow">
  <div class="name">${p.id===me.id?'Tum':esc(p.name)}</div>
  <div class="preview">${esc(aboutOf(p)||'@'+p.username)}</div></div>
  ${isAdminP(p)?'<span class="ownerbadge"> Owner</span>':g.owner===p.id?'<span class="small" style="color:var(--grn)">Admin</span>':''}
  ${canRemove?`<button class="btn sm danger" data-remove="${p.id}">${LANG==='ur'?'Remove karo':'Remove'}</button>`:''}</div>`}).join('')}
 <div class="divider" style="margin:10px 14px"></div>
 <button class="setrow" id="gAdminsOnly" ${(iAmAdmin()||g.owner===me.id)?'':'disabled style="opacity:.75"'}><span class="ic">${ic('lock',21)}</span>
 <span class="grow"><div class="t">${LANG==='ur'?'Sirf admin message kare':'Only admins can send messages'}</div>
 <div class="d">${adminsOnlyOf(g)?(LANG==='ur'?'Abhi sirf admin bhej sakta hai':'Only admins can send now'):(LANG==='ur'?'Abhi sab message kar sakte hain':'Everyone can send now')}</div></span>
 <span class="switch ${adminsOnlyOf(g)?'on':''}"></span></button>
 <button class="setrow" id="gMute"><span class="ic">${ic('bell',23)}</span>
 <span class="grow"><div class="t">Mute notifications</div></span>
 <span class="switch ${myMem?.muted?'on':''}"></span></button>
 ${(iAmAdmin()||g.owner===me.id)?`<button class="setrow" id="gEdit"><span class="ic">${ic('compose',20)}</span><span class="grow"><div class="t">Group badlo — naam, photo, tafseel</div></span><span class="chev">›</span></button>
 <button class="setrow" id="gClearAll"><span class="ic">${ic('trash',20)}</span><span class="grow"><div class="t">Saari chat delete karo (sab ke liye)</div></span></button>`:''}
 <button class="setrow" id="gLeave"><span class="ic" style="color:#f15c6d">${ic('back',23)}</span>
 <span class="grow"><div class="t" style="color:#f15c6d">Exit group</div></span></button>
 </div>`;
 $('#backBtn').onclick=()=>{view={kind:'group',id:g.id,title:g.name};renderView()};
 document.querySelectorAll('[data-user]').forEach(b=>b.onclick=e=>{if(e.target.closest('[data-remove]'))return;userSheet(b.dataset.user,{scope:'group',id:g.id})});
 document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=e=>{e.stopPropagation();
  const p=profiles[b.dataset.remove];
  confirmSheet(LANG==='ur'?'Member remove karo?':'Remove member?',
   esc(p?.name||'')+(LANG==='ur'?' ko group se nikal diya jayega. Woh group nahi dekh sakega aur message nahi kar sakega.':' will be removed from the group. They will not see the group or send messages.'),
   LANG==='ur'?'Haan, remove karo':'Yes, remove',async()=>{
    const{error}=await sb.from('group_members').delete().eq('group_id',g.id).eq('user_id',b.dataset.remove);
    if(error)return toast(error.message);
    await loadAll();groupInfoView();toast(LANG==='ur'?'Member remove ho gaya':'Member removed')})});
 const gao=$('#gAdminsOnly');if(gao&&(iAmAdmin()||g.owner===me.id))gao.onclick=async()=>{
  const on=!adminsOnlyOf(g);
  if(!await setAdminsOnly('group',g.id,on))return toast(LANG==='ur'?'Setting save nahi hui':'Setting not saved');
  await loadAll();groupInfoView();
  toast(on?(LANG==='ur'?'Ab sirf admin message karega':'Now only admins can send'):(LANG==='ur'?'Ab sab message kar sakte hain':'Now everyone can send'))};
 const ge=$('#gEdit');if(ge)ge.onclick=()=>groupEditSheet(g.id);
 const gc=$('#gClearAll');if(gc)gc.onclick=()=>{view={kind:'group',id:g.id,title:g.name};adminClearChat()};
 $('#addMem').onclick=()=>{
  const inGroup=new Set(mem.map(m=>m.user_id));
  const cand=Object.values(profiles)
   .filter(pr=>pr.id!==me.id&&!inGroup.has(pr.id)&&!blocks.includes(pr.id)
    &&privOf(pr).groups!=='koi'
    &&(privOf(pr).groups==='sab'||friendIds().includes(pr.id)))
   .map(pr=>pr.id);
  sheet(`<h3>Member Add Karo</h3>${cand.length?cand.map(id=>{const p=profiles[id];
   return `<div class="row" style="padding-left:0;padding-right:0">${av(p)}
   <div class="grow"><div class="name">${esc(p?.name||'')}</div><div class="preview">@${esc(p?.username||'')}</div></div>
   <button class="btn sm" data-add="${id}">Add</button></div>`}).join('')
   :'<div class="empty" style="padding:24px">Add karne ke liye koi dost baqi nahi hai</div>'}`,()=>{
   document.querySelectorAll('[data-add]').forEach(b=>b.onclick=async()=>{
    const{error}=await sb.from('group_members').insert({group_id:g.id,user_id:b.dataset.add});
    if(error)return toast(error.message);
    closeSheet();await loadAll();groupInfoView();toast('Member add ho gaya')})})};
 $('#gMute').onclick=async()=>{
  await sb.from('group_members').update({muted:!myMem?.muted}).eq('group_id',g.id).eq('user_id',me.id);
  await loadAll();groupInfoView();toast(myMem?.muted?'Unmute ho gaya':'Mute ho gaya')};
 $('#gLeave').onclick=async()=>{
  await sb.from('group_members').delete().eq('group_id',g.id).eq('user_id',me.id);
  view=null;await loadAll();tab='chats';render();toast('Group chhor diya')};
}
/* ---------- user sheet / block / report ---------- */
async function blockUser(id){
 const was=blocks.includes(id);
 const{error}=was?await sb.from('blocks').delete().eq('blocker',me.id).eq('blocked',id)
  :await sb.from('blocks').insert({blocker:me.id,blocked:id});
 if(error)return toast('Kaam nahi hua, dobara try karo');
 await loadAll();view=null;tab='chats';render();toast(blocks.includes(id)?'Block ho gaya':'Unblock ho gaya');
}
/* v105 Unfriend: dosti dono taraf se khatam, Block se alag.
   Purani chat history server par rehti hai lekin chat list se hat
   jati hai; dobara dost banne par wohi chat wapas dikhti hai. */
function unfriendUser(id){
 const p=profiles[id];
 confirmSheet('Dosti khatam karo?',
  esc(p?.name||'Is dost')+' se dosti dono taraf se khatam ho jayegi. Private chat band ho jayegi, dobara baat ke liye friend request bhejni paregi.',
  'Haan, dosti khatam karo',async()=>{
   const{error}=await sb.from('friendships').delete().eq('status','accepted')
    .or(`and(requester.eq.${me.id},addressee.eq.${id}),and(requester.eq.${id},addressee.eq.${me.id})`);
   if(error)return toast('Dosti khatam nahi hui, dobara try karo');
   await loadAll();view=null;tab='chats';render();toast('Dosti khatam ho gayi')});
}
async function reportUser(id){
 const{error}=await sb.from('reports').insert({reporter:me.id,reported:id,reason:'User report'});
 toast(error?'Report nahi gayi, dobara try karo':'Report bhej di, shukriya');
}
/* v62: profile tap = seedha poora profile (Videos/GupShup jaisa).
   Darmiyan wali sheet khatam — Block/Report/Owner control ab
   profile ke upar walay ⋮ menu mein hain. */
function profileMenuSheet(id,ctx,ov){
 const p=profiles[id];if(!p||id===me.id)return;
 const adm=iAmAdmin()&&ctx&&(ctx.scope==='room'||ctx.scope==='group')&&!isAdminP(p);
 const banned=adm?banOf(ctx.scope,ctx.id,id,['ban','kick']):null;
 const muted=adm?banOf(ctx.scope,ctx.id,id,['mute']):null;
 sheet(`<h3 style="margin:2px 0 12px">${esc(p.name||'')}</h3>
 ${friendIds().includes(id)?'<button class="btn ghost" id="pmUnfriend">Dost khatam karo</button>':''}
 <button class="btn ghost" id="pmBlock" style="margin-top:9px">${blocks.includes(id)?'Unblock Karo':' Block Karo'}</button>
 <button class="btn danger" id="pmReport" style="margin-top:9px"> Report Karo</button>
 ${adm?`<div class="adminbox"><div class="adminttl"> Owner Control</div>
  ${muted?`<button class="btn ghost" id="pmUnmute"> Unmute karo</button>`:`<button class="btn ghost" id="pmMute"> Mute karo (message nahi bhej sakega)</button>`}
  ${banned?`<button class="btn" id="pmUnban" style="margin-top:9px"> Wapas aane do (unban)</button>`
   :`<button class="btn danger" id="pmKick" style="margin-top:9px"> Kick karo (nikalo)</button>
     <button class="btn danger" id="pmBan" style="margin-top:9px"> Ban karo (hamesha ke liye)</button>`}
 </div>`:''}`,()=>{
  const done=fn=>()=>{closeSheet();if(ov)ov.remove();fn()};
  const uf=$('#pmUnfriend');if(uf)uf.onclick=done(()=>unfriendUser(id));
  $('#pmBlock').onclick=done(()=>blockUser(id));
  $('#pmReport').onclick=done(()=>reportUser(id));
  const bind=(sel,fn)=>{const el=$(sel);if(el)el.onclick=done(fn)};
  bind('#pmMute',()=>adminBan(ctx.scope,ctx.id,id,'mute'));
  bind('#pmUnmute',()=>adminUnban(ctx.scope,ctx.id,id,['mute']));
  bind('#pmKick',()=>adminBan(ctx.scope,ctx.id,id,'kick'));
  bind('#pmBan',()=>adminBan(ctx.scope,ctx.id,id,'ban'));
  bind('#pmUnban',()=>adminUnban(ctx.scope,ctx.id,id,['ban','kick']));});
}
function userSheet(id,ctx){openCreatorProfile(id,ctx)}
/* ---------- v28 Owner/Admin control (Ali) ----------
   Asal taqat server par hai (supabase/admin-controls.sql): sirf is_admin
   wala user kick/ban/mute/delete/edit kar sakta hai. SQL lagne se pehle
   button dabane par saaf message aata hai, jhooti kamyabi nahi. */
function adminFail(error){
 if(error&&/admin_bans|is_admin|description|photo_url|schema cache|does not exist/i.test(error.message||''))
  return toast(' Owner control abhi on ho raha hai, thodi dair mein try karo');
 toast(error?error.message:'Kaam nahi hua, dobara try karo');
}
async function adminBan(scope,sid,uid,kind){
 if(!iAmAdmin())return;
 const p=profiles[uid];
 const{error}=await sb.from('admin_bans').upsert(
  {scope,scope_id:String(sid),user_id:uid,kind,banned_by:me.id},
  {onConflict:'scope,scope_id,user_id,kind'});
 if(error)return adminFail(error);
 if(scope==='group'&&(kind==='kick'||kind==='ban'))
  await sb.from('group_members').delete().eq('group_id',sid).eq('user_id',uid);
 await loadAll();
 toast(kind==='mute'?` ${p?.name||'User'} mute ho gaya`
  :kind==='kick'?` ${p?.name||'User'} nikal diya gaya`
  :` ${p?.name||'User'} ban ho gaya`);
 if(view&&(view.kind==='room'||view.kind==='group'))loadMessages();
 else if(!view)render();
}
async function adminUnban(scope,sid,uid,kinds){
 if(!iAmAdmin())return;
 const allKinds=[...new Set([...(kinds||[]),'mute'])];
 const{error}=await sb.from('admin_bans').delete()
  .eq('scope',scope).eq('scope_id',String(sid)).eq('user_id',uid).in('kind',allKinds);
 if(error)return adminFail(error);
 await loadAll();toast(' Pabandi hat gayi');
 if(view&&(view.kind==='room'||view.kind==='group'))loadMessages();
 else if(!view)render();
}
async function adminDeleteMsg(mid,scope){
 const table=scope==='room'?'room_messages':scope==='group'?'group_messages':'messages';
 const{data:dm}=await sb.from(table).select('body').eq('id',mid);
 const{error}=await sb.from(table).delete().eq('id',mid);
 if(error)return adminFail(error);
 await removeMsgMedia(dm);
 toast(' Message delete ho gaya');loadMessages();
}
function adminMsgSheet(bub){
 const mid=bub.dataset.mid,scope=bub.dataset.scope,sender=bub.dataset.sender;
 const p=profiles[sender];
 sheet(`<h3> Owner Control</h3>
  <div class="small muted" style="margin-bottom:12px">${esc(p?.name||'User')} · @${esc(p?.username||'')}</div>
  <div class="reactgrid">${REACT_QUICK.map(e=>`<button class="reactemo big" data-aemo="${e}">${e}</button>`).join('')}</div>
  <button class="btn danger" id="aDelMsg" style="margin-top:14px"> Ye message delete karo</button>
  ${sender!==me.id&&!isAdminP(p)?`<button class="btn ghost" id="aUser" style="margin-top:9px"> ${esc(p?.name||'User')} ko control karo (kick / ban / mute)</button>`:''}
  <button class="btn ghost" id="aClose" style="margin-top:9px">Band Karo</button>`,()=>{
  document.querySelectorAll('[data-aemo]').forEach(b=>b.onclick=()=>{closeSheet();setReaction(mid,scope,b.dataset.aemo)});
  $('#aDelMsg').onclick=()=>{closeSheet();adminDeleteMsg(mid,scope)};
  const au=$('#aUser');if(au)au.onclick=()=>userSheet(sender,{scope,id:view.id});
  $('#aClose').onclick=closeSheet;});
}
async function adminClearChat(){
 const v=view;if(!v||(v.kind!=='room'&&v.kind!=='group'))return;
 confirmSheet(' Saari chat delete karo?',
  LANG==='ur'?('Is '+(v.kind==='room'?'room':'group')+' ke <b>saare message sab ke liye</b> delete ho jayenge. Ye wapas nahi aayenge.')
   :('All messages in this '+(v.kind==='room'?'room':'group')+' will be <b>deleted for everyone</b>. This cannot be undone.'),
  'Haan, sab delete karo',async()=>{
   const table=v.kind==='room'?'room_messages':'group_messages';
   const col=v.kind==='room'?'room_id':'group_id';
   let dm=[],from=0;
   while(true){
    const{data}=await sb.from(table).select('body').eq(col,v.id).range(from,from+999);
    dm=dm.concat(data||[]);
    if(!data||data.length<1000)break;
    from+=1000;
   }
   const{error}=await sb.from(table).delete().eq(col,v.id);
   if(error)return adminFail(error);
   await removeMsgMedia(dm);
   toast(' Saari chat saaf ho gayi');loadMessages();});
}
function roomMembersList(roomId){
 const bannedIds=new Set(adminBans.filter(b=>b.scope==='room'
  &&String(b.scope_id)===String(roomId)&&['ban','kick'].includes(b.kind)).map(b=>b.user_id));
 const all=Object.values(profiles).filter(p=>p.name!=='Deleted User'
  &&!(p.settings&&p.settings.deleted)&&!bannedIds.has(p.id));
 if(roomId.startsWith('city:')){const c=roomId.slice(5);
  return all.filter(p=>normCity(p.city).toLowerCase()===c)}
 return all;
}
function roomInfoView(){
 const v=view;if(!v||v.kind!=='room')return;
 const meta=roomMeta[v.id]||{};
 const mem=roomMembersList(v.id).slice().sort((a,b)=>(isAdminP(b)-isAdminP(a))||(online(b.id)-online(a.id))||a.name.localeCompare(b.name));
 const own=ownerProfile();
 const banned=adminBans.filter(b=>b.scope==='room'&&String(b.scope_id)===String(v.id)&&['ban','kick'].includes(b.kind));
 const img=meta.photo_url||(v.id==='pakistan'?'assets/room-pakistan.jpg':v.id==='world'?'assets/room-world.jpg':'assets/room-city.jpg');
 view={kind:'roominfo',id:v.id,title:v.title};
 app.innerHTML=`<div class="chathead"><button class="iconbtn" id="backBtn">${ic('back',23)}</button>
 <div class="grow" style="padding-left:4px"><div class="nm">Room info</div></div></div>
 <div class="main">
 <div class="roominfobanner"><img src="${esc(img)}" alt="" onerror="this.remove()">
  <div class="bigroom-shade"></div><div class="roominfotxt">
  <div class="bigroom-name" style="font-size:28px">${esc(meta.title||v.title)}</div>
  <div class="bigroom-tag">${esc(descClean(meta.description)||'Sab log baat kar sakte hain')}</div></div></div>
 <div class="small muted" style="text-align:center;padding:10px"> ${mem.length} Members · <span class="green">● ${mem.filter(p=>online(p.id)).length} Online</span>
 ${own?`<div style="margin-top:6px"><span class="ownerbadge"> Owner</span> <b>${esc(own.name)}</b> <span class="muted">@${esc(own.username)}</span></div>`:''}</div>
 ${iAmAdmin()?`<button class="setrow" id="rAdd"><span class="ic">${ic('plus',20)}</span><span class="grow"><div class="t">Log add karo</div><div class="d">Kisi ko is room mein shamil karo</div></span><span class="chev">›</span></button>
 <button class="setrow" id="rEdit"><span class="ic">${ic('compose',20)}</span><span class="grow"><div class="t">Room badlo — naam, photo, tafseel</div></span><span class="chev">›</span></button>
 <button class="setrow" id="rClear"><span class="ic">${ic('trash',20)}</span><span class="grow"><div class="t">Saari chat delete karo (sab ke liye)</div></span></button>`:''}
 <button class="setrow" id="rAdminsOnly" ${iAmAdmin()?'':'disabled style="opacity:.75"'}><span class="ic">${ic('lock',21)}</span>
 <span class="grow"><div class="t">${LANG==='ur'?'Sirf admin message kare':'Only admins can send messages'}</div>
 <div class="d">${adminsOnlyOf(meta)?(LANG==='ur'?'Abhi sirf admin bhej sakta hai':'Only admins can send now'):(LANG==='ur'?'Abhi sab message kar sakte hain':'Everyone can send now')}</div></span>
 <span class="switch ${adminsOnlyOf(meta)?'on':''}"></span></button>
 <h4 style="padding-left:14px">Log (${mem.length})</h4>
 ${mem.map(p=>{const b=banOf('room',v.id,p.id,['ban','kick']),mu=banOf('room',v.id,p.id,['mute']);
  return `<button class="row" data-user="${p.id}">${av(p)}<div class="grow">
  <div class="name">${p.id===me.id?'Tum':esc(p.name)}${ownerBadge(p)}</div>
  <div class="preview">@${esc(p.username)} ·  ${esc(p.city)}${b?(LANG==='ur'?' ·  Nikala hua':' ·  Removed'):mu?' ·  Mute':''}</div></div>
  ${online(p.id)?'<span class="green small">● Online</span>':''}</button>`}).join('')}
 ${iAmAdmin()&&banned.length?`<h4 style="padding-left:14px"> Nikale hue log (${banned.length})</h4>
  ${banned.map(b=>{const p=profiles[b.user_id];if(!p)return '';
   return `<div class="row">${av(p)}<div class="grow"><div class="name">${esc(p.name)}</div>
   <div class="preview">@${esc(p.username)} · ${b.kind==='ban'?'Ban':'Kick'}</div></div>
   <button class="btn sm" data-unban="${p.id}">Wapas aane do</button></div>`}).join('')}`:''}
 </div>`;
 $('#backBtn').onclick=()=>{view={kind:'room',id:v.id,title:v.title};renderView()};
 document.querySelectorAll('[data-user]').forEach(b=>b.onclick=()=>userSheet(b.dataset.user,{scope:'room',id:v.id}));
 document.querySelectorAll('[data-unban]').forEach(b=>b.onclick=async()=>{
  await adminUnban('room',v.id,b.dataset.unban,['ban','kick']);
  view={kind:'room',id:v.id,title:v.title};roomInfoView()});
 const rao=$('#rAdminsOnly');if(rao&&iAmAdmin())rao.onclick=async()=>{
  const on=!adminsOnlyOf(roomMeta[v.id]);
  if(!await setAdminsOnly('room',v.id,on))return toast(LANG==='ur'?'Setting save nahi hui':'Setting not saved');
  await loadAll();view={kind:'room',id:v.id,title:v.title};roomInfoView();
  toast(on?(LANG==='ur'?'Ab sirf admin message karega':'Now only admins can send'):(LANG==='ur'?'Ab sab message kar sakte hain':'Now everyone can send'))};
 const ra=$('#rAdd');if(ra)ra.onclick=()=>roomAddSheet(v.id,v.title);
 const re=$('#rEdit');if(re)re.onclick=()=>roomEditSheet(v.id);
 const rc=$('#rClear');if(rc)rc.onclick=()=>{view={kind:'room',id:v.id,title:v.title};adminClearChat()};
}
/* v77 Owner: kisi ko room mein add karo. Sheher room mein add karna matlab
   us banday ka sheher is sheher par set karna (server permission chahiye,
   supabase/owner-add-city-v77.sql). Pakistan/World mein sab pehle se hain,
   wahan nikale hue logon ko wapas add kar sakte ho. */
function roomAddSheet(roomId,roomTitle){
 const isCity=roomId.startsWith('city:');
 const cityName=isCity?normCity(roomId.slice(5)):'';
 const bannedIds=new Set(adminBans.filter(b=>b.scope==='room'&&String(b.scope_id)===String(roomId)&&['ban','kick'].includes(b.kind)).map(b=>b.user_id));
 const cands=Object.values(profiles).filter(p=>p.id!==me.id&&!isAdminP(p))
  .filter(p=>isCity?normCity(p.city)!==cityName:bannedIds.has(p.id))
  .sort((a,b)=>a.name.localeCompare(b.name));
 sheet(`<h3> Log add karo</h3>
  <div class="small muted" style="margin-bottom:12px">${isCity
   ?`Jise add karoge us ka sheher <b>${esc(cityName)}</b> ho jayega aur woh ${esc(cityName)} Room mein aa jayega.`
   :'Is room mein app ke saare log pehle se hain. Nikale hue logon ko yahan se wapas add kar sakte ho.'}</div>
  ${cands.length?cands.map(p=>`<div class="row">${av(p)}<div class="grow">
    <div class="name">${esc(p.name)}</div>
    <div class="preview">@${esc(p.username)} ·  ${esc(p.city||'')}</div></div>
    <button class="btn sm" data-adduser="${p.id}">Add karo</button></div>`).join('')
   :'<div class="small muted" style="text-align:center;padding:14px">Add karne ke liye koi banda nahi hai.</div>'}
  <button class="btn ghost" id="raClose" style="margin-top:12px">Band Karo</button>`,()=>{
  $('#raClose').onclick=closeSheet;
  document.querySelectorAll('[data-adduser]').forEach(b=>b.onclick=async()=>{
   const uid=b.dataset.adduser,p=profiles[uid];b.disabled=true;
   if(bannedIds.has(uid))await adminUnban('room',roomId,uid,['ban','kick','mute']);
   if(isCity){
    const{data,error}=await sb.from('profiles').update({city:cityName}).eq('id',uid).select('id');
    if(error||!data||!data.length){b.disabled=false;
     return toast(' Add wala control abhi on ho raha hai, thodi dair mein try karo')}
    await sb.from('rooms').upsert({id:roomId,title:roomMeta[roomId]?.title||cityName+' Room',kind:'city'},{onConflict:'id',ignoreDuplicates:true});
   }
   await loadAll();closeSheet();
   toast(` ${p?.name||'User'} room mein add ho gaya`);
   view={kind:'room',id:roomId,title:roomTitle};roomInfoView();
  });});
}
function roomEditSheet(roomId){
 const id=roomId||view.id,meta=roomMeta[id]||{};
 let photoUrl=meta.photo_url||'';
 sheet(`<h3> Room Badlo</h3>
  <label class="flabel">Room ka naam</label>
  <input id="reTitle" class="finput" maxlength="60" value="${esc(meta.title||view.title||'')}">
  <label class="flabel">Tafseel (naam ke neeche wali line)</label>
  <input id="reDesc" class="finput" maxlength="80" value="${esc(descClean(meta.description))}" placeholder="Talk • Make Friends • Enjoy">
  <label class="flabel">Room ki photo</label>
  <button class="btn ghost" id="rePhotoBtn"> Gallery se photo chuno</button>
  <input type="file" id="rePhoto" accept="image/*" hidden>
  <div id="rePrev">${photoUrl?`<img class="editprev" src="${esc(photoUrl)}" alt="">`:''}</div>
  <button class="btn" id="reSave" style="margin-top:14px">Save Karo</button>
  <button class="btn ghost" id="reCancel" style="margin-top:9px">Cancel</button>`,()=>{
  $('#rePhotoBtn').onclick=()=>$('#rePhoto').click();
  $('#rePhoto').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
   toast('Photo lag rahi hai…');const url=await uploadPhoto(f,'room-');if(!url)return;
   photoUrl=url;$('#rePrev').innerHTML=`<img class="editprev" src="${esc(url)}" alt="">`};
  $('#reCancel').onclick=closeSheet;
  $('#reSave').onclick=async()=>{
   const title=$('#reTitle').value.trim();if(!title)return toast('Naam likho');
   const kind=id==='pakistan'?'country':id==='world'?'world':'city';
   const{error}=await sb.from('rooms').upsert(
    {id,title,kind,description:descWithAO($('#reDesc').value.trim(),adminsOnlyOf(meta)),photo_url:photoUrl||null});
   if(error)return adminFail(error);
   closeSheet();await loadAll();toast(' Room badal gaya');
   view={kind:'room',id,title};renderView();};});
}
function groupEditSheet(groupId){
 const g=groups.find(x=>x.id===(groupId||view.id));if(!g)return;
 let photoUrl=/^https?:\/\//.test(g.icon||'')?g.icon:'';
 sheet(`<h3> Group Badlo</h3>
  <label class="flabel">Group ka naam</label>
  <input id="geName" class="finput" maxlength="60" value="${esc(g.name)}">
  <label class="flabel">Tafseel</label>
  <input id="geDesc" class="finput" maxlength="120" value="${esc(descClean(g.description))}">
  <label class="flabel">Group ki photo</label>
  <button class="btn ghost" id="gePhotoBtn"> Gallery se photo chuno</button>
  <input type="file" id="gePhoto" accept="image/*" hidden>
  <div id="gePrev">${photoUrl?`<img class="editprev" src="${esc(photoUrl)}" alt="">`:''}</div>
  <button class="btn" id="geSave" style="margin-top:14px">Save Karo</button>
  <button class="btn ghost" id="geCancel" style="margin-top:9px">Cancel</button>`,()=>{
  $('#gePhotoBtn').onclick=()=>$('#gePhoto').click();
  $('#gePhoto').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
   toast('Photo lag rahi hai…');const url=await uploadPhoto(f,'group-');if(!url)return;
   photoUrl=url;$('#gePrev').innerHTML=`<img class="editprev" src="${esc(url)}" alt="">`};
  $('#geCancel').onclick=closeSheet;
  $('#geSave').onclick=async()=>{
   const name=$('#geName').value.trim();if(!name)return toast('Naam likho');
   const patch={name,description:descWithAO($('#geDesc').value.trim(),adminsOnlyOf(g))};
   if(photoUrl)patch.icon=photoUrl;
   const{error}=await sb.from('groups').update(patch).eq('id',g.id);
   if(error)return adminFail(error);
   closeSheet();await loadAll();toast(' Group badal gaya');
   view={kind:'group',id:g.id,title:name};renderView();};});
}

/* ---------- v28 safety: apna message delete, gaali filter, gandi media rok ----------
   Media check phone ke andar hota hai (photo/video ke frame dekh kar).
   Ye best-effort hai, 100% guarantee koi app nahi de sakti — is liye
   Owner delete/ban aur report bhi saath hai. */
function msgLongPress(bub){enterMsgSelect(bub)}
async function deleteOwnMsg(mid,scope){
 const table=scope==='room'?'room_messages':scope==='group'?'group_messages':'messages';
 const{data:dm}=await sb.from(table).select('body').eq('id',mid).eq('sender',me.id);
 const{error}=await sb.from(table).delete().eq('id',mid).eq('sender',me.id);
 if(error)return adminFail(error);
 await removeMsgMedia(dm);
 toast(' Message delete ho gaya (sab ke liye)');loadMessages();
}
const BADWORDS=['madarchod','behenchod','bhenchod','bc','mc','chutiya','chutiye','gandu','randi','kanjar','harami','haramzada','haramzadi','kutta','kutti','kamine','kamina','beghairat','besharam','lanti','phudi','lund','choot','chut','tatti','fuck','fucking','fucker','shit','bitch','bastard','asshole','dick','pussy','porn','sex','nude','nudes'];
function cleanBadWords(text){
 let out=String(text||'');
 if(/^\[(photo|video|voice|sticker)\]/.test(out)){
  const i=out.indexOf('\n');if(i<0)return out;
  return out.slice(0,i+1)+cleanBadWords(out.slice(i+1));}
 for(const w of BADWORDS){
  const pat=w.split('').map(c=>c+'+').join('[\\s._*-]*');
  out=out.replace(new RegExp('(^|[^a-z])('+pat+')(?=$|[^a-z])','gi'),
   (m,p1,p2)=>p1+'*'.repeat(Math.max(3,p2.replace(/[^a-z]/gi,'').length)));}
 return out;
}
function skinRatio(cv){
 const ctx=cv.getContext('2d',{willReadFrequently:true});
 const d=ctx.getImageData(0,0,cv.width,cv.height).data;
 let skin=0,total=0,cSkin=0,cTotal=0;
 const x0=cv.width*.25,x1=cv.width*.75,y0=cv.height*.2,y1=cv.height*.85;
 for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++){
  const i=(y*cv.width+x)*4,r=d[i],g=d[i+1],b=d[i+2];
  const mx=Math.max(r,g,b),mn=Math.min(r,g,b);
  const cb=128-0.168736*r-0.331264*g+0.5*b,cr=128+0.5*r-0.418688*g-0.081312*b;
  const isSkin=(r>95&&g>40&&b>20&&mx-mn>15&&Math.abs(r-g)>15&&r>g&&r>b&&r<255)
   ||(cb>77&&cb<127&&cr>133&&cr<173&&r>80&&r>g&&g>b);
  total++;if(isSkin)skin++;
  if(x>x0&&x<x1&&y>y0&&y<y1){cTotal++;if(isSkin)cSkin++}}
 return{all:skin/total,center:cTotal?cSkin/cTotal:0};
}
function frameBlocked(src,w,h){
 if(!w||!h)return false;
 const cv=document.createElement('canvas');cv.width=96;cv.height=96;
 try{cv.getContext('2d').drawImage(src,0,0,96,96)}catch(e){return false}
 const r=skinRatio(cv);
 return r.all>0.50||(r.all>0.40&&r.center>0.55)||r.center>0.72;
}
function shareAppInvite(){const url=location.origin+location.pathname;
 if(navigator.share)return navigator.share({title:'GupShup',text:'Chat with me on GupShup',url}).catch(()=>{});
 return navigator.clipboard?.writeText(url).then(()=>toast('Invite link copied')).catch(()=>toast(url))}
async function mediaBlocked(file,isVideo){
 try{
  if(!isVideo){
   const bmp=await loadCropImage(file).catch(()=>null);
   if(!bmp)return false;
   return frameBlocked(bmp,bmp.width,bmp.height);
  }
  const url=URL.createObjectURL(file);
  try{
   const vid=document.createElement('video');
   vid.muted=true;vid.playsInline=true;vid.preload='auto';vid.src=url;
   await new Promise((res,rej)=>{vid.onloadedmetadata=res;vid.onerror=rej;
    setTimeout(rej,6000)});
   const dur=isFinite(vid.duration)?vid.duration:0;
   const points=dur>2?[0.08,0.28,0.5,0.72,0.92]:[0];
   for(const p of points){
    await new Promise(res=>{vid.onseeked=res;vid.currentTime=dur*p;
     setTimeout(res,2500)});
    if(frameBlocked(vid,vid.videoWidth,vid.videoHeight))return true;
   }
   return false;
  }finally{URL.revokeObjectURL(url)}
 }catch(e){return false}
}

/* v114 App lock: is phone par PIN. App khule ya 1 minute peeche rahe to PIN maangta hai. */
const pinHash=pin=>{let h=5381;for(const c of String(pin))h=((h<<5)+h+c.charCodeAt(0))>>>0;return 'p'+h.toString(36)};
let _lockShown=false,_hiddenAt=0;
function appLockOn(){return !!localStorage.getItem('gupshup_pin')}
function showAppLock(){
 if(_lockShown||!appLockOn())return;_lockShown=true;
 const ov=document.createElement('div');ov.className='applock';ov.id='appLock';
 ov.innerHTML=`<img src="icons/icon-192.png" alt=""><h2>Enter your PIN</h2>
  <div class="pindots" id="pinDots"><i></i><i></i><i></i><i></i></div>
  <div class="pinkeys">${[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>
   k===''?'<span></span>':`<button data-pin="${k}">${k}</button>`).join('')}</div>`;
 document.body.append(ov);
 let pin='';
 const paint=()=>{ov.querySelectorAll('#pinDots i').forEach((d,i)=>d.classList.toggle('on',i<pin.length))};
 ov.querySelectorAll('[data-pin]').forEach(b=>b.onclick=()=>{
  const k=b.dataset.pin;
  if(k==='⌫')pin=pin.slice(0,-1);else if(pin.length<4)pin+=k;
  paint();
  if(pin.length===4){
   if(pinHash(pin)===localStorage.getItem('gupshup_pin')){ov.remove();_lockShown=false}
   else{pin='';ov.classList.add('shake');setTimeout(()=>{ov.classList.remove('shake');paint()},450);paint()}
  }});
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)_hiddenAt=Date.now();
 else if(_hiddenAt&&Date.now()-_hiddenAt>60000)showAppLock()});
function appLockSheet(){
 const on=appLockOn();
 sheet(`<h3>App lock</h3>
  <p class="small muted" style="line-height:1.6">A 4-digit PIN on this phone. GupShup asks for it when the app opens and after it stays in the background for a minute.</p>
  ${on?`<button class="btn danger" id="pinOff" style="margin-top:14px">Turn off app lock</button>`
      :`<div class="field" style="margin-top:12px"><label>New 4-digit PIN</label>
        <input id="pinNew" type="password" inputmode="numeric" maxlength="4" placeholder="4 digits"></div>
        <button class="btn" id="pinOn">Turn on app lock</button>`}`,()=>{
  const onB=$('#pinOn');if(onB)onB.onclick=()=>{
   const v=$('#pinNew').value.trim();
   if(!/^\d{4}$/.test(v))return toast('Write a 4-digit PIN');
   try{localStorage.setItem('gupshup_pin',pinHash(v))}catch(e){}
   closeSheet();toast('App lock is on');renderSettings()};
  const offB=$('#pinOff');if(offB)offB.onclick=()=>{
   try{localStorage.removeItem('gupshup_pin')}catch(e){}
   closeSheet();toast('App lock is off');renderSettings()};
 });
}
/* v114 Screen time: roz ka limit, poora ho to ek dafa khabar */
setInterval(()=>{
 try{
  if(!me||document.hidden)return;
  const lim=settings().chats.screenLimit||0;if(!lim)return;
  const day=new Date().toDateString();
  const cur=lsGet('screenTime',{day,sec:0,warned:false});
  if(cur.day!==day){cur.day=day;cur.sec=0;cur.warned=false}
  cur.sec+=30;
  if(cur.sec>=lim*60&&!cur.warned){cur.warned=true;
   toast('Daily screen time limit reached ('+lim+' min)')}
  lsSet('screenTime',cur);
 }catch(e){}
},30000);


/* ================= GupShup 2.0 Stage 1 (v132) =================
   Daily experience, polls, quiz, trending, referral, creator studio,
   admin dashboard. Sab ginti asal data se hai — fake count, fake
   trending ya fake notification kahin nahi. Poll/quiz ke vote asal
   server par save hote hain (room_messages mein marker ke saath),
   is liye har phone par ek jaisi asal ginti dikhti hai. */
const gs2T=(en,ur)=>LANG==='ur'?ur:en;
const gs2DayKey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const gs2DayIdx=()=>Math.floor((new Date().setHours(0,0,0,0))/864e5);
const GS2_QUESTIONS=[
 ['What is one good thing that happened in your city today?','Aaj tumhare sheher mein ek achi baat kya hui?'],
 ['If you could teach everyone one skill, what would it be?','Agar tum sab ko ek hunar sikha sako to woh kya hoga?'],
 ['What is your favourite place in Pakistan and why?','Pakistan mein tumhari sab se pasandeeda jagah konsi hai aur kyun?'],
 ['Which song is stuck in your head today?','Aaj konsa gana zehen mein atka hua hai?'],
 ['What small habit changed your life?','Konsi chhoti si aadat ne tumhari zindagi badli?'],
 ['Tea or coffee — and how do you take it?','Chai ya coffee — aur kaisi peete ho?'],
 ['What is the best advice you ever received?','Sab se achi naseehat konsi mili thi?'],
 ['Which Pakistani city do you want to visit next?','Agla konsa sheher dekhna chahte ho?'],
 ['What made you smile today?','Aaj kis baat par muskurahat aayi?'],
 ['If money was no problem, what would you build for your city?','Paisay ki fikar na ho to apne sheher ke liye kya banaoge?'],
 ['What is one thing you are learning these days?','Aaj kal kya naya seekh rahe ho?'],
 ['Who is your favourite Pakistani creator right now?','Is waqt tumhara pasandeeda creator kaun hai?'],
 ['What is the tastiest food of your city?','Tumhare sheher ka sab se mazay ka khana kya hai?'],
 ['What would you tell your younger self?','Apne chhote wale khud ko kya kehte?']];
const GS2_POLLS=[
 {q:['Best time for chai?','Chai ka best waqt?'],o:[['Morning','Subah'],['Evening','Shaam'],['Late night','Raat der'],['Any time','Har waqt']]},
 {q:['Which season do you like most?','Sab se pasandeeda mausam?'],o:[['Winter','Sardi'],['Summer','Garmi'],['Spring','Bahaar'],['Rainy','Baarish']]},
 {q:['Cricket or football?','Cricket ya football?'],o:[['Cricket','Cricket'],['Football','Football'],['Both','Dono'],['Neither','Koi nahi']]},
 {q:['How do you spend your free time?','Fursat mein kya karte ho?'],o:[['Videos','Videos'],['Friends','Dost'],['Games','Games'],['Sleep','Neend']]},
 {q:['Best Pakistani food?','Sab se best khana?'],o:[['Biryani','Biryani'],['Karahi','Karahi'],['Daal','Daal'],['BBQ','BBQ']]},
 {q:['Mountains or sea?','Pahaar ya samandar?'],o:[['Mountains','Pahaar'],['Sea','Samandar'],['Both','Dono']]},
 {q:['Early riser or night owl?','Jaldi uthne walay ya raat jagney walay?'],o:[['Early riser','Jaldi uthna'],['Night owl','Raat jagna']]},
 {q:['Which app do you open first in the morning?','Subah sab se pehle konsi app kholte ho?'],o:[['Chat','Chat'],['Videos','Videos'],['News','Khabrein'],['Games','Games']]},
 {q:['Study or business — better path today?','Aaj ke daur mein parhai ya karobar?'],o:[['Study','Parhai'],['Business','Karobar'],['Both','Dono']]},
 {q:['Favourite travel style?','Safar kaisa pasand hai?'],o:[['With family','Ghar walon ke saath'],['With friends','Doston ke saath'],['Solo','Akele']]}];
const GS2_CITY_POLLS=[
 {q:['What does your city need most?','Tumhare sheher ko sab se zyada kya chahiye?'],o:[['Jobs','Rozgaar'],['Roads','Sarkein'],['Parks','Park'],['Internet','Internet']]},
 {q:['Best hangout spot in your city?','Sheher mein doston ke saath best jagah?'],o:[['Bazaar','Bazaar'],['Park','Park'],['Tea stall','Chai ka dhaba'],['Ground','Maidan']]},
 {q:['How is the weather in your city today?','Aaj sheher ka mausam kaisa hai?'],o:[['Hot','Garam'],['Pleasant','Khushgawar'],['Cold','Thanda'],['Rainy','Baarish wala']]},
 {q:['What is your city famous for?','Tumhara sheher kis cheez ke liye mashhoor hai?'],o:[['Food','Khana'],['People','Log'],['Nature','Qudrat'],['History','Tareekh']]}];
const GS2_QUIZ=[
 ['What is the capital of Pakistan?',['Karachi','Islamabad','Lahore','Peshawar'],1],
 ['Which is the longest river of Pakistan?',['Jhelum','Chenab','Indus','Ravi'],2],
 ['In which year did Pakistan come into being?',['1940','1947','1956','1971'],1],
 ['What is the national flower of Pakistan?',['Rose','Jasmine','Tulip','Sunflower'],1],
 ['Which city is called the City of Lights?',['Lahore','Karachi','Multan','Quetta'],1],
 ['K2 is located in which mountain range?',['Himalayas','Hindu Kush','Karakoram','Salt Range'],2],
 ['Who wrote the national anthem of Pakistan?',['Allama Iqbal','Hafeez Jalandhari','Faiz Ahmad Faiz','Ahmed Faraz'],1],
 ['What is 15 + 27?',['32','42','52','41'],1],
 ['Which planet is known as the Red Planet?',['Venus','Jupiter','Mars','Saturn'],2],
 ['How many provinces does Pakistan have?',['3','4','5','6'],1],
 ['Which is the largest province by area?',['Punjab','Sindh','Balochistan','KPK'],2],
 ['What is the chemical symbol for water?',['CO2','H2O','O2','NaCl'],1],
 ['Which city is famous for the Badshahi Mosque?',['Delhi','Lahore','Agra','Multan'],1],
 ['How many days are there in a leap year?',['364','365','366','367'],2],
 ['Which animal is the national animal of Pakistan?',['Lion','Markhor','Tiger','Deer'],1],
 ['What is 9 x 8?',['64','72','81','69'],1],
 ['Which sea lies south of Pakistan?',['Red Sea','Arabian Sea','Caspian Sea','Black Sea'],1],
 ['Who was the first Governor-General of Pakistan?',['Liaquat Ali Khan','Quaid-e-Azam','Ayub Khan','Iskander Mirza'],1],
 ['Which is the smallest province by area?',['Sindh','KPK','Punjab','Balochistan'],1],
 ['What gas do plants absorb from the air?',['Oxygen','Nitrogen','Carbon dioxide','Helium'],2],
 ['Which city is known as the City of Gardens?',['Islamabad','Lahore','Peshawar','Faisalabad'],1],
 ['How many minutes are there in 2.5 hours?',['120','140','150','160'],2],
 ['Which is the national sport of Pakistan?',['Cricket','Hockey','Squash','Football'],1],
 ['The Indus River flows into which sea?',['Arabian Sea','Bay of Bengal','Red Sea','Mediterranean'],0],
 ['What is the square root of 144?',['11','12','13','14'],1],
 ['Which pass connects Pakistan with China?',['Khyber Pass','Bolan Pass','Khunjerab Pass','Lowari Pass'],2],
 ['Which language is the national language of Pakistan?',['Punjabi','Urdu','Pashto','Sindhi'],1],
 ['How many players are in a cricket team on the field?',['9','10','11','12'],2],
 ['Which fruit is called the king of fruits in Pakistan?',['Apple','Mango','Banana','Orange'],1],
 ['What is 100 divided by 4?',['20','25','30','40'],1]];
const gs2DailyQ=()=>GS2_QUESTIONS[gs2DayIdx()%GS2_QUESTIONS.length];
const gs2PollOf=(scope)=>scope==='city'
 ?GS2_CITY_POLLS[gs2DayIdx()%GS2_CITY_POLLS.length]
 :GS2_POLLS[gs2DayIdx()%GS2_POLLS.length];
const gs2QuizToday=()=>{const s=gs2DayIdx()*5;return Array.from({length:5},(_,i)=>GS2_QUIZ[(s+i*7)%GS2_QUIZ.length])};

/* ---- poll / quiz asal server data ---- */
async function gs2FetchMarks(prefix){
 try{
  const{data,error}=await sb.from('room_messages')
   .select('sender,body,created_at').eq('room_id','gs2-polls')
   .like('body',prefix+'%').order('created_at',{ascending:true}).limit(2000);
  if(error)return[];
  return data||[];
 }catch(e){return[]}
}
function gs2PollState(rows,scope){
 const day=gs2DayKey(),cityKey=normCity(me.city||'').toLowerCase();
 const latest={};
 (rows||[]).forEach(r=>{
  const p=String(r.body||'').split('|');
  if(p[0]!=='GS2POLL'||p[1]!==day||p[2]!==scope)return;
  if(scope==='city'&&p[3]!==cityKey)return;
  const opt=scope==='city'?+p[4]:+p[3];
  if(Number.isFinite(opt))latest[r.sender]=opt;
 });
 const counts={};let mine=-1;
 Object.entries(latest).forEach(([uid,opt])=>{
  counts[opt]=(counts[opt]||0)+1;
  if(uid===me.id)mine=opt;
 });
 return{counts,total:Object.keys(latest).length,mine};
}
async function gs2Vote(scope,opt){
 const cityKey=normCity(me.city||'').toLowerCase();
 const body=scope==='city'
  ?`GS2POLL|${gs2DayKey()}|city|${cityKey}|${opt}`
  :`GS2POLL|${gs2DayKey()}|pak|${opt}`;
 const{error}=await sb.from('room_messages')
  .insert({room_id:'gs2-polls',sender:me.id,body});
 return !error;
}
function gs2PollHtml(scope,state){
 const poll=gs2PollOf(scope);
 const q=gs2T(poll.q[0],poll.q[1]);
 return `<div class="gs2card">
  <div class="gs2cardhead"><span>${scope==='city'?'🏙️':'🇵🇰'}</span>
   <b>${scope==='city'?gs2T('City poll','Sheher ka poll'):gs2T('Pakistan poll','Pakistan poll')}</b>
   <small>${state.total} ${gs2T(state.total===1?'vote':'votes','vote')}</small></div>
  <div class="gs2q">${esc(q)}</div>
  ${poll.o.map((o,i)=>{
   const n=state.counts[i]||0;
   const pct=state.total?Math.round(n/state.total*100):0;
   const mine=state.mine===i;
   return `<button class="gs2opt${mine?' mine':''}" data-gs2vote="${scope}:${i}">
    <span class="gs2optfill" style="width:${state.mine>=0?pct:0}%"></span>
    <span class="gs2opttx">${mine?'✓ ':''}${esc(gs2T(o[0],o[1]))}</span>
    ${state.mine>=0?`<span class="gs2optpc">${pct}% · ${n}</span>`:''}
   </button>`}).join('')}
  <div class="gs2note">${state.mine>=0
   ?gs2T('Tap another option to change your vote.','Doosra option dabao to vote badal jayega.')
   :gs2T('Tap to vote. Results show after voting.','Vote karne ke liye dabao. Nateeja vote ke baad dikhega.')}</div>
 </div>`;
}
function gs2WirePolls(root,rerender){
 root.querySelectorAll('[data-gs2vote]').forEach(b=>b.onclick=async()=>{
  const[scope,opt]=b.dataset.gs2vote.split(':');
  b.disabled=true;
  const ok=await gs2Vote(scope,+opt);
  if(!ok){b.disabled=false;return toast(gs2T('Vote could not be saved. Try again.','Vote save nahi hua, dobara try karo.'))}
  if(navigator.vibrate)navigator.vibrate(30);
  rerender();
 });
}

/* ---- referral ---- */
const gs2RefLink=()=>location.origin+location.pathname+'?ref='+encodeURIComponent(me.username||'');
const gs2Referred=()=>Object.values(profiles).filter(p=>
 p.id!==me.id&&p.settings&&p.settings.privacy&&p.settings.privacy.referredBy===me.username);
const gs2RefBadge=n=>n>=25?'💎':n>=10?'👑':n>=5?'🏆':n>=1?'🌱':'';
function gs2CaptureRef(){
 try{
  const ref=new URLSearchParams(location.search).get('ref');
  if(ref&&/^[a-z0-9_]{8,30}$/.test(ref))localStorage.setItem('gupshup_ref',ref);
 }catch(e){}
}
gs2CaptureRef();

/* ---- trending asal engagement se ---- */
const GS2_CITIES=['Peshawar','Karachi','Lahore','Islamabad','Quetta','Multan','Faisalabad'];
const GS2_TOPICS=[['comedy','Comedy'],['gaming','Gaming'],['education','Education'],
 ['entertainment','Entertainment'],['technology','Technology']];
let gs2TrendCache={at:0,vids:null};
async function gs2TrendingData(){
 if(gs2TrendCache.vids&&Date.now()-gs2TrendCache.at<300000)return gs2TrendCache.vids;
 let vids=[];
 try{
  const{data}=await sb.from('videos').select('*')
   .order('created_at',{ascending:false}).limit(150);
  vids=(data||[]).filter(v=>canSeeVideo(v)&&!blocks.includes(v.user_id));
 }catch(e){vids=feedVideos.filter(v=>canSeeVideo(v))}
 const ids=vids.map(v=>v.id);
 const cnt=async(t)=>{const m={};if(!ids.length)return m;
  try{const{data}=await sb.from(t).select('video_id').in('video_id',ids).limit(5000);
   (data||[]).forEach(r=>m[r.video_id]=(m[r.video_id]||0)+1)}catch(e){}
  return m};
 const[likes,coms,shares,saves]=await Promise.all([
  cnt('video_likes'),cnt('video_comments'),cnt('video_shares'),cnt('video_saves')]);
 vids.forEach(v=>{
  v._likes=likes[v.id]||0;v._coms=coms[v.id]||0;
  v._shares=shares[v.id]||0;v._saves=saves[v.id]||0;
  const ageH=Math.max(1,(Date.now()-new Date(v.created_at).getTime())/36e5);
  v._score=((+v.views||0)+v._likes*10+v._coms*15+v._shares*20+v._saves*12)
   /Math.pow(ageH,0.35);
 });
 vids.sort((a,b)=>b._score-a._score);
 vsMerge(vids,[],[]);
 gs2TrendCache={at:Date.now(),vids};
 return vids;
}
function gs2TrendFilter(vids,cat){
 if(!cat||cat==='pakistan')return vids;
 if(GS2_CITIES.includes(cat))
  return vids.filter(v=>normCity(profiles[v.user_id]?.city||'')===cat);
 return vids.filter(v=>vsTagsOf(v).some(t=>t.toLowerCase()===cat)
  ||(capOf(v)+' '+(v.hashtags||'')).toLowerCase().includes(cat));
}
function gs2WireVideoGrid(root){
 root.querySelectorAll('[data-vsvid]').forEach(b=>b.onclick=()=>{
  tab='videos';view=null;feedMode='foryou';feedQ='';
  feedFocusId=b.dataset.vsvid;feedLoaded=true;renderVideos()});
 root.querySelectorAll('[data-vsuser]').forEach(b=>b.onclick=()=>openCreatorProfile(b.dataset.vsuser));
 root.querySelectorAll('[data-followbtn]').forEach(b=>b.onclick=()=>toggleFollow(b.dataset.followbtn));
}

/* ---- Daily / Today page ---- */
async function gs2RenderToday(box){
 const q=gs2DailyQ();
 const hour=new Date().getHours();
 const greet=hour<12?gs2T('Good morning','Subah bakhair')
  :hour<17?gs2T('Good afternoon','Assalamualaikum')
  :gs2T('Good evening','Shaam bakhair');
 box.innerHTML=`
 <div class="gs2hero">
  <div class="gs2herotx"><b>${greet}, ${esc((me.name||'').split(' ')[0])} 👋</b>
  <span>${gs2T('Your day on GupShup — question, poll, quiz and fresh videos.',
    'GupShup par tumhara din — sawaal, poll, quiz aur nayi videos.')}</span></div>
  <div class="gs2heroic">✨</div>
 </div>
 <div class="gs2card">
  <div class="gs2cardhead"><span>💬</span><b>${gs2T('Question of the day','Aaj ka sawaal')}</b></div>
  <div class="gs2q big">${esc(gs2T(q[0],q[1]))}</div>
  <div class="gs2btnrow">
   <button class="gs2btn" id="gs2AnsCity">${gs2T('Answer in my city room','Sheher room mein jawab do')}</button>
   <button class="gs2btn ghost" id="gs2AnsPak">${gs2T('Pakistan room','Pakistan room')}</button>
  </div>
 </div>
 <div id="gs2Polls"></div>
 <div class="gs2card">
  <div class="gs2cardhead"><span>🧠</span><b>${gs2T('Daily quiz','Roz ka quiz')}</b>
   <small>5 ${gs2T('questions','sawaal')}</small></div>
  <div class="gs2note" style="margin:2px 0 10px">${gs2T(
   'Five general-knowledge questions. Your score joins the weekly leaderboard.',
   'Paanch aam maloomat ke sawaal. Score haftay ki leaderboard mein jayega.')}</div>
  <button class="gs2btn" id="gs2QuizGo">${gs2T('Play today\'s quiz','Aaj ka quiz khelo')}</button>
  <div id="gs2QuizBoard" style="margin-top:12px"></div>
 </div>
 <div class="gs2card">
  <div class="gs2cardhead"><span>🔥</span><b>${gs2T('Trending in Pakistan','Pakistan mein trending')}</b>
   <button class="gs2mini" id="gs2TrendGo">${gs2T('See all','Sab dekho')} ›</button></div>
  <div id="gs2TrendMini"></div>
 </div>
 <div class="gs2card">
  <div class="gs2cardhead"><span>👥</span><b>${gs2T('From people you follow','Jinhein follow karte ho')}</b></div>
  <div id="gs2FollowNew"></div>
 </div>
 <div class="gs2card">
  <div class="gs2cardhead"><span>🏅</span><b>${gs2T('Your progress','Tumhari progress')}</b></div>
  <div id="gs2Progress"></div>
 </div>`;
 const openRoom=(id,title)=>{tab='rooms';view={kind:'room',id,title};renderView()};
 box.querySelector('#gs2AnsCity').onclick=()=>openRoom(cityRoomId(me.city),normCity(me.city)+' Room');
 box.querySelector('#gs2AnsPak').onclick=()=>openRoom('pakistan','Pakistan Room');
 box.querySelector('#gs2QuizGo').onclick=()=>settingsPage('quiz');
 box.querySelector('#gs2TrendGo').onclick=()=>settingsPage('trending');
 const paintPolls=async()=>{
  const rows=await gs2FetchMarks('GS2POLL|'+gs2DayKey()+'|');
  const el=box.querySelector('#gs2Polls');if(!el)return;
  el.innerHTML=gs2PollHtml('pak',gs2PollState(rows,'pak'))
   +gs2PollHtml('city',gs2PollState(rows,'city'));
  gs2WirePolls(el,paintPolls);
 };
 paintPolls();
 gs2QuizBoard(box.querySelector('#gs2QuizBoard'));
 const vids=await gs2TrendingData();
 const tm=box.querySelector('#gs2TrendMini');
 if(tm){
  const top=vids.slice(0,6);
  tm.innerHTML=top.length?vsGrid(top)
   :`<div class="gs2note">${gs2T('No videos yet. Post the first one and it will appear here.',
     'Abhi koi video nahi. Pehli video lagao, yahan dikhegi.')}</div>`;
  gs2WireVideoGrid(tm);
 }
 const fn=box.querySelector('#gs2FollowNew');
 if(fn){
  const fresh=vids.filter(v=>myFollows.includes(v.user_id)).slice(0,6);
  fn.innerHTML=fresh.length?vsGrid(fresh)
   :`<div class="gs2note">${myFollows.length
     ?gs2T('No new videos from people you follow yet.','Jinhein follow karte ho unki nayi video abhi nahi.')
     :gs2T('Follow creators and their new videos will show here.','Creators ko follow karo, unki nayi videos yahan aayengi.')}</div>`;
  gs2WireVideoGrid(fn);
 }
 const pr=box.querySelector('#gs2Progress');
 if(pr){
  const st=streakInfo(),ref=gs2Referred().length,mon=monCachedStats();
  pr.innerHTML=`<div class="gs2stats">
   <div><b>🔥 ${st.count}</b><span>${gs2T('Day streak','Din ka streak')}</span></div>
   <div><b>🔥 ${bestFriendStreak()}</b><span>${gs2T('Friend streak','Dost streak')}</span></div>
   <div><b>${gs2RefBadge(ref)} ${ref}</b><span>${gs2T('Friends invited','Dost bulaye')}</span></div>
   <div><b>${fmtN(mon.followers||0)}</b><span>Followers</span></div>
  </div>
  <button class="gs2btn ghost" id="gs2RefGo" style="margin-top:12px">🎁 ${gs2T('Invite friends, earn a badge','Dost bulao, badge kamao')}</button>`;
  pr.querySelector('#gs2RefGo').onclick=()=>settingsPage('referral');
 }
}

/* ---- Quiz ---- */
async function gs2QuizBoard(el){
 if(!el)return;
 const rows=await gs2FetchMarks('GS2QUIZ|');
 const weekStart=Date.now()-7*864e5;
 const best={};
 (rows||[]).forEach(r=>{
  const p=String(r.body||'').split('|');
  if(p[0]!=='GS2QUIZ')return;
  const day=new Date(p[1]+'T12:00:00').getTime();
  if(!(day>=weekStart))return;
  const score=+p[2]||0;
  /* har din ka behtareen score, phir haftay ka kul */
  const k=r.sender+'|'+p[1];
  if(best[k]==null||score>best[k])best[k]=score;
 });
 const totals={};
 Object.entries(best).forEach(([k,score])=>{
  const uid=k.split('|')[0];
  totals[uid]=(totals[uid]||0)+score;
 });
 const board=Object.entries(totals).sort((a,b)=>b[1]-a[1]).slice(0,10);
 el.innerHTML=`<div class="gs2cardhead" style="margin-bottom:6px"><span>🏆</span>
  <b>${gs2T('This week\'s quiz leaderboard','Is haftay ki quiz leaderboard')}</b></div>`
  +(board.length?board.map(([uid,score],i)=>{
    const p=profiles[uid]||{name:'User',username:''};
    return `<button class="gs2boardrow" data-vsuser="${uid}">
     <span class="gs2rank${i<3?' hot':''}">${i+1}</span>${av(p,'sm')}
     <span class="grow"><b>${esc(p.name||'User')}</b><small>@${esc(p.username||'')}</small></span>
     <b class="gs2score">${score}</b></button>`}).join('')
   :`<div class="gs2note">${gs2T('Nobody has played this week yet. Be the first!',
     'Is haftay abhi kisi ne nahi khela. Pehle tum khelo!')}</div>`);
 gs2WireVideoGrid(el);
}
async function gs2RenderQuiz(box){
 const played=await gs2FetchMarks('GS2QUIZ|'+gs2DayKey()+'|');
 const mine=played.filter(r=>r.sender===me.id)
  .map(r=>+String(r.body).split('|')[2]||0);
 if(mine.length){
  const best=Math.max(...mine);
  box.innerHTML=`<div class="gs2card" style="text-align:center">
   <div style="font-size:52px">${best===5?'🏆':best>=3?'🎉':'💪'}</div>
   <div class="gs2q big">${gs2T('Quiz done for today','Aaj ka quiz ho gaya')} · ${best} / 5</div>
   <div class="gs2note">${gs2T('Five new questions tomorrow.','Kal paanch naye sawaal milenge.')}</div>
   <div id="gs2QuizBoard3" style="margin-top:14px;text-align:left"></div>
   <button class="gs2btn ghost" id="gs2QuizBack2" style="margin-top:12px">${gs2T('Back to Today','Today par wapas')}</button>
  </div>`;
  box.querySelector('#gs2QuizBack2').onclick=()=>settingsPage('today');
  gs2QuizBoard(box.querySelector('#gs2QuizBoard3'));
  return;
 }
 const qs=gs2QuizToday();
 let idx=0,score=0,answered=false;
 const doneKey='gs2quiz_'+gs2DayKey();
 const paint=()=>{
  if(idx>=qs.length){
   const prev=+lsGet(doneKey,-1);
   if(score>prev)lsSet(doneKey,score);
   box.innerHTML=`<div class="gs2card" style="text-align:center">
    <div style="font-size:52px">${score===5?'🏆':score>=3?'🎉':'💪'}</div>
    <div class="gs2q big">${gs2T('You scored','Tumhara score')} ${score} / 5</div>
    <div class="gs2note">${gs2T('Come back tomorrow for five new questions.',
      'Kal phir aana, paanch naye sawaal milenge.')}</div>
    <div id="gs2QuizBoard2" style="margin-top:14px;text-align:left"></div>
    <button class="gs2btn ghost" id="gs2QuizBack" style="margin-top:12px">${gs2T('Back to Today','Today par wapas')}</button>
   </div>`;
   box.querySelector('#gs2QuizBack').onclick=()=>settingsPage('today');
   gs2QuizBoard(box.querySelector('#gs2QuizBoard2'));
   if(score>=3&&typeof funConfetti==='function')funConfetti(40);
   return;
  }
  const[q,opts,ans]=qs[idx];
  answered=false;
  box.innerHTML=`<div class="gs2card">
   <div class="gs2cardhead"><span>🧠</span><b>${gs2T('Question','Sawaal')} ${idx+1} / 5</b>
    <small>${gs2T('Score','Score')} ${score}</small></div>
   <div class="gs2quizbar"><i style="width:${idx/5*100}%"></i></div>
   <div class="gs2q big">${esc(q)}</div>
   ${opts.map((o,i)=>`<button class="gs2opt" data-gs2ans="${i}">
     <span class="gs2opttx">${esc(o)}</span></button>`).join('')}
  </div>`;
  box.querySelectorAll('[data-gs2ans]').forEach(b=>b.onclick=async()=>{
   if(answered)return;answered=true;
   const pick=+b.dataset.gs2ans,good=pick===ans;
   if(good)score++;
   b.classList.add(good?'right':'wrong');
   const right=box.querySelector(`[data-gs2ans="${ans}"]`);
   if(right)right.classList.add('right');
   if(navigator.vibrate)navigator.vibrate(good?30:80);
   idx++;
   if(idx>=qs.length){
    try{await sb.from('room_messages').insert({room_id:'gs2-polls',
     sender:me.id,body:`GS2QUIZ|${gs2DayKey()}|${score}`})}catch(e){}
   }
   setTimeout(paint,900);
  });
 };
 paint();
}

/* ---- Trending page ---- */
let gs2TrendCat='pakistan';
async function gs2RenderTrending(box){
 const cats=[['pakistan','🇵🇰 Pakistan'],
  ...GS2_CITIES.map(c=>[c,c]),
  ...GS2_TOPICS.map(([k,l])=>[k,l])];
 box.innerHTML=`<div class="gs2chips">${cats.map(([k,l])=>
   `<button class="fchip${gs2TrendCat===k?' on':''}" data-gs2cat="${k}">${l}</button>`).join('')}</div>
  <div class="gs2note" style="padding:0 16px 8px">${gs2T(
   'Ranked by real views, likes, comments, shares and saves. No fake counts.',
   'Asal views, likes, comments, shares aur saves se tartib hai. Fake ginti nahi.')}</div>
  <div id="gs2TrendBody"></div>`;
 const vids=await gs2TrendingData();
 const paint=()=>{
  const body=box.querySelector('#gs2TrendBody');if(!body)return;
  const list=gs2TrendFilter(vids,gs2TrendCat).slice(0,30);
  const creators={};
  list.forEach(v=>{creators[v.user_id]=(creators[v.user_id]||0)+v._score});
  const topCreators=Object.entries(creators).sort((a,b)=>b[1]-a[1]).slice(0,8);
  body.innerHTML=
   (topCreators.length?`<div class="secttl">${gs2T('Top creators','Top creators')}</div>
    <div class="gs2creators">${topCreators.map(([uid])=>{
     const p=profiles[uid];if(!p)return '';
     return `<button class="gs2creator" data-vsuser="${uid}">${av(p)}
      <b>${esc((p.name||'').split(' ')[0])}</b><small>@${esc(p.username||'')}</small>
      ${uid!==me.id?`<span class="gs2follow${myFollows.includes(uid)?' on':''}" data-followbtn="${uid}">${myFollows.includes(uid)?'Following':'Follow'}</span>`:''}
     </button>`}).join('')}</div>`:'')
   +`<div class="secttl">${gs2T('Trending videos','Trending videos')}</div>`
   +(list.length?vsGrid(list)
     :`<div class="gs2note" style="padding:0 16px">${gs2T(
       'No videos in this category yet. Post one with a hashtag and it can trend here.',
       'Is category mein abhi video nahi. Hashtag ke saath video lagao, yahan aa sakti hai.')}</div>`);
  gs2WireVideoGrid(body);
  body.querySelectorAll('.gs2follow').forEach(s=>s.onclick=e=>{
   e.stopPropagation();toggleFollow(s.dataset.followbtn).then(paint)});
 };
 box.querySelectorAll('[data-gs2cat]').forEach(b=>b.onclick=()=>{
  gs2TrendCat=b.dataset.gs2cat;
  box.querySelectorAll('[data-gs2cat]').forEach(x=>x.classList.toggle('on',x===b));
  paint();
 });
 paint();
}

/* ---- Referral page ---- */
function gs2RenderReferral(box){
 const ref=gs2Referred(),n=ref.length;
 const tiers=[[1,'🌱'],[5,'🏆'],[10,'👑'],[25,'💎']];
 const next=tiers.find(([t])=>n<t);
 box.innerHTML=`<div class="gs2hero">
   <div class="gs2herotx"><b>🎁 ${gs2T('Invite friends','Dost bulao')}</b>
   <span>${gs2T('Share your link. When a friend joins with it, your count grows and badges unlock.',
     'Apna link bhejo. Dost us se join kare to ginti barhegi aur badge khulenge.')}</span></div>
   <div class="gs2heroic">${gs2RefBadge(n)||'🎁'}</div>
  </div>
  <div class="gs2card">
   <div class="gs2stats">
    <div><b>${n}</b><span>${gs2T('Friends joined','Dost join hue')}</span></div>
    <div><b>${gs2RefBadge(n)||'—'}</b><span>${gs2T('Your badge','Tumhara badge')}</span></div>
    <div><b>${next?next[0]-n:0}</b><span>${next?gs2T('To next badge','Agla badge'):gs2T('All badges unlocked','Saare badge khul gaye')}</span></div>
   </div>
   <div class="gs2reflink">${esc(gs2RefLink())}</div>
   <div class="gs2note">${gs2T('Your invite code','Tumhara invite code')}: <b>@${esc(me.username)}</b></div>
   <div class="gs2btnrow" style="margin-top:12px">
    <button class="gs2btn" id="gs2RefShare">${gs2T('Share invite','Invite bhejo')}</button>
    <button class="gs2btn ghost" id="gs2RefCopy">${gs2T('Copy link','Link copy karo')}</button>
   </div>
   <div class="gs2tiers">${tiers.map(([t,e])=>
     `<span class="${n>=t?'on':''}">${e} ${t}</span>`).join('')}</div>
  </div>
  <div class="gs2card">
   <div class="gs2cardhead"><span>👥</span><b>${gs2T('Friends who joined with your link','Tumhare link se join honay walay')}</b></div>
   ${ref.length?ref.map(p=>`<button class="gs2boardrow" data-vsuser="${p.id}">${av(p,'sm')}
     <span class="grow"><b>${esc(p.name||'User')}</b><small>@${esc(p.username||'')} · ${esc(p.city||'')}</small></span>
    </button>`).join('')
    :`<div class="gs2note">${gs2T('Nobody yet. Share your link with friends to start.',
      'Abhi koi nahi. Link doston ko bhejo, shuruaat karo.')}</div>`}
  </div>`;
 gs2WireVideoGrid(box);
 box.querySelector('#gs2RefCopy').onclick=async()=>{
  try{await navigator.clipboard.writeText(gs2RefLink());
   toast(gs2T('Invite link copied','Invite link copy ho gaya'))}
  catch(e){toast(gs2RefLink())}};
 box.querySelector('#gs2RefShare').onclick=async()=>{
  const text=gs2T('Chat with me on GupShup — rooms for your city, status, videos and streaks!',
   'GupShup par mere saath chat karo — sheher ke rooms, status, videos aur streaks!');
  try{
   if(navigator.share){await navigator.share({title:'GupShup',text,url:gs2RefLink()});return}
   throw 0;
  }catch(e){
   try{await navigator.clipboard.writeText(text+'\n'+gs2RefLink());
    toast(gs2T('Invite copied — paste it anywhere','Invite copy ho gaya — kahin bhi paste kar do'))}
   catch(err){toast(gs2RefLink())}
  }};
}

/* ---- Creator Studio header (analytics ke upar) ---- */
async function gs2StudioHead(box){
 const[mon,vd]=await Promise.all([monetizeStats(),
  sb.from('videos').select('id,views').eq('user_id',me.id).limit(500)
   .then(r=>r.data||[],()=>[])]);
 const views=vd.reduce((s,v)=>s+(+v.views||0),0);
 const ids=vd.map(v=>v.id);
 const cnt=async(t)=>{if(!ids.length)return 0;
  try{const{count}=await sb.from(t).select('video_id',{count:'exact',head:true})
   .in('video_id',ids);return count||0}catch(e){return 0}};
 const[coms,shares,saves,reposts]=await Promise.all([
  cnt('video_comments'),cnt('video_shares'),cnt('video_saves'),cnt('video_reposts')]);
 const badges=[];
 if(vd.length>=1)badges.push('🎬 '+gs2T('First video','Pehli video'));
 if(vd.length>=10)badges.push('🎥 10 '+gs2T('videos','videos'));
 if(mon.followers>=100)badges.push('⭐ 100 followers');
 if(mon.followers>=1000)badges.push('🌟 1,000 followers');
 if(mon.likes>=1000)badges.push('❤️ 1,000 likes');
 if(bestFriendStreak()>=7)badges.push('🔥 7-'+gs2T('day streak','din streak'));
 const rb=gs2RefBadge(gs2Referred().length);
 if(rb)badges.push(rb+' '+gs2T('Inviter','Dost bulanay wala'));
 const fp=Math.min(100,mon.followers/MON_FOLLOWERS*100);
 const lp=Math.min(100,mon.likes/MON_LIKES*100);
 const unlocked=mon.followers>=MON_FOLLOWERS&&mon.likes>=MON_LIKES;
 box.innerHTML=`<div class="gs2hero">
   <div class="gs2herotx"><b>🎬 Creator Studio</b>
   <span>${gs2T('Your real numbers, all in one place.','Tumhari asal ginti, ek jagah.')}</span></div>
   <div class="gs2heroic">📈</div>
  </div>
  <div class="gs2card"><div class="gs2stats six">
   <div><b>${fmtN(views)}</b><span>Views</span></div>
   <div><b>${fmtN(mon.followers)}</b><span>Followers</span></div>
   <div><b>${fmtN(mon.likes)}</b><span>Likes</span></div>
   <div><b>${fmtN(coms)}</b><span>Comments</span></div>
   <div><b>${fmtN(shares)}</b><span>Shares</span></div>
   <div><b>${fmtN(reposts)}</b><span>Reposts</span></div>
   <div><b>${fmtN(saves)}</b><span>Saves</span></div>
   <div><b>${fmtN(vd.length)}</b><span>Videos</span></div>
  </div>
  ${badges.length?`<div class="gs2badges">${badges.map(b=>`<span>${b}</span>`).join('')}</div>`:''}
  </div>
  <div class="gs2card">
   <div class="gs2cardhead"><span>💰</span><b>${gs2T('Creator rewards','Creator inaam')}</b>
    <small>${unlocked?gs2T('Conditions met','Shartein poori'):gs2T('Locked','Band')}</small></div>
   <div class="monrow"><div class="monlab"><span>Followers</span>
    <b>${fmtN(mon.followers)} / ${fmtN(MON_FOLLOWERS)}</b></div>
    <div class="monbar"><i style="width:${fp.toFixed(1)}%"></i></div></div>
   <div class="monrow"><div class="monlab"><span>Likes</span>
    <b>${fmtN(mon.likes)} / ${fmtN(MON_LIKES)}</b></div>
    <div class="monbar"><i style="width:${lp.toFixed(1)}%"></i></div></div>
   <div class="gs2note">${unlocked
     ?gs2T('You met both conditions. Payout is not on yet — you will be told here when it opens. No earnings are promised before that.',
       'Dono shartein poori ho gayi hain. Payout abhi on nahi hai — on honay par yahin khabar milegi. Us se pehle kamai ka waada nahi.')
     :gs2T('Reach 10,000 followers and 10 lakh likes to unlock monetization. Payout is not on yet, so no earnings are promised.',
       '10,000 followers aur 10 lakh likes par monetize khulega. Payout abhi on nahi hai, is liye kamai ka waada nahi.')}</div>
  </div>`;
}

/* ---- Admin dashboard (sirf Owner) ---- */
async function gs2RenderAdmin(box){
 if(!iAmAdmin()){box.innerHTML=`<div class="gs2card">${gs2T('Owner only.','Sirf Owner ke liye.')}</div>`;return}
 const all=Object.values(profiles).filter(p=>p.name!=='Deleted User'
  &&!(p.settings&&p.settings.deleted));
 const now=Date.now();
 const active24=all.filter(p=>p.last_seen&&now-new Date(p.last_seen).getTime()<864e5).length;
 const active7=all.filter(p=>p.last_seen&&now-new Date(p.last_seen).getTime()<7*864e5).length;
 const new7=all.filter(p=>p.created_at&&now-new Date(p.created_at).getTime()<7*864e5).length;
 const cities={};all.forEach(p=>{const c=normCity(p.city||'');if(c)cities[c]=(cities[c]||0)+1});
 const topCities=Object.entries(cities).sort((a,b)=>b[1]-a[1]).slice(0,8);
 const count=async(t,fn)=>{try{let q=sb.from(t).select('id',{count:'exact',head:true});
   if(fn)q=fn(q);const{count:c,error}=await q;return error?null:(c||0)}catch(e){return null}};
 const[videos,groupsN,roomsN,reportsN,statusN,refN]=await Promise.all([
  count('videos'),count('groups'),count('rooms'),count('reports'),
  count('statuses'),Promise.resolve(all.filter(p=>p.settings?.privacy?.referredBy).length)]);
 let storageTxt='—';
 try{
  const{data}=await sb.storage.from('gupshup').list('',{limit:1000});
  if(data)storageTxt=data.length+' '+gs2T('folders','folders');
 }catch(e){}
 const stat=(v,l)=>`<div><b>${v==null?'—':fmtN(v)}</b><span>${l}</span></div>`;
 box.innerHTML=`<div class="gs2hero">
   <div class="gs2herotx"><b>👑 ${gs2T('Owner dashboard','Owner dashboard')}</b>
   <span>${gs2T('Real numbers only — exactly as they are.','Sirf asal ginti — jaisi hai waisi.')}</span></div>
   <div class="gs2heroic">📊</div>
  </div>
  <div class="gs2card"><div class="gs2stats">
   ${stat(all.length,gs2T('Total users','Kul users'))}
   ${stat(active24,gs2T('Active 24h','24 ghante active'))}
   ${stat(active7,gs2T('Active 7 days','7 din active'))}
   ${stat(new7,gs2T('New this week','Is haftay naye'))}
   ${stat(videos,'Videos')}
   ${stat(statusN,'Status (24h)')}
   ${stat(groupsN,'Groups')}
   ${stat(roomsN,'Rooms')}
   ${stat(reportsN,'Reports')}
   ${stat(refN,gs2T('Joined by invite','Invite se aaye'))}
  </div>
  <div class="gs2note" style="margin-top:10px">${gs2T('Storage folders','Storage folders')}: ${esc(storageTxt)} · ${gs2T('Free storage is 1 GB total.','Free storage kul 1 GB hai.')}</div>
  </div>
  <div class="gs2card">
   <div class="gs2cardhead"><span>🏙️</span><b>${gs2T('Users by city','Sheher ke hisaab se users')}</b></div>
   ${topCities.length?topCities.map(([c,n])=>`<div class="gs2boardrow" style="cursor:default">
     <span class="grow"><b>${esc(c)}</b></span><b class="gs2score">${n}</b></div>`).join('')
    :`<div class="gs2note">${gs2T('No users yet.','Abhi koi user nahi.')}</div>`}
  </div>
  <div class="gs2card">
   <div class="gs2cardhead"><span>🛡️</span><b>${gs2T('Moderation','Nigrani')}</b></div>
   <div class="gs2note">${gs2T(
     'Dirty photo/video check runs before sending and is not 100%. Reports and Owner delete/ban are the fallback.',
     'Gandi photo/video bhejne se pehle rukti hai, lekin check 100% nahi. Reports aur Owner delete/ban peeche ka rasta hai.')}</div>
   <button class="gs2btn" id="gs2AdminReports" style="margin-top:10px">${gs2T('Open reports','Reports kholo')}</button>
  </div>`;
 box.querySelector('#gs2AdminReports').onclick=()=>showReports();
}

/* ---- quiet hours ---- */
function gs2QuietNow(){
 try{
  const n=settings().notifications;
  if(!n.quietOn)return false;
  const from=parseInt(n.quietFrom??23,10),to=parseInt(n.quietTo??7,10);
  const h=new Date().getHours();
  return from===to?false:from<to?(h>=from&&h<to):(h>=from||h<to);
 }catch(e){return false}
}

/* ---- chats screen par Today card ---- */
function gs2TodayCardHtml(){
 const q=gs2DailyQ();
 return `<button class="gs2today" id="gs2TodayCard">
  <span class="gs2todayic">✨</span>
  <span class="grow"><b>${gs2T('Today on GupShup','Aaj GupShup par')}</b>
  <small>${esc(gs2T(q[0],q[1]))}</small></span>
  <span class="gs2todaygo">›</span></button>`;
}


boot().then(()=>showAppLock()).catch(e=>{app.innerHTML=`<div class="welcome"><img src="icons/icon-512.png"><h1>Gup<span>Shup</span></h1><p class="err">${esc(e.message)}</p><button class="btn" onclick="localStorage.removeItem('gupshup_cfg');location.reload()">Keys Dobara Lagao</button></div>`});
