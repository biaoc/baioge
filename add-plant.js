// 处理表单提交
function handleFormSubmit(e) {
    e.preventDefault();
    console.log('表单提交开始');
    
    const form = e.target;
    const formData = new FormData(form);
    const fileInput = document.getElementById('plant-image');
    
    if (fileInput.files && fileInput.files[0]) {
        console.log('有文件上传');
        const reader = new FileReader();
        reader.onload = function(e) {
            console.log('文件读取完成');
            const plant = {
                name: formData.get('name'),
                type: formData.get('type'),
                location: formData.get('location'),
                waterFrequency: formData.get('waterFrequency'),
                lastWatered: formData.get('lastWatered'),
                notes: formData.get('notes'),
                image: e.target.result,
                status: '健康'
            };
            console.log('植物数据:', plant);
            
            if (addPlant(plant)) {
                alert('花卉添加成功！');
                form.reset();
            } else {
                alert('添加失败，请重试。');
            }
        };
        reader.readAsDataURL(fileInput.files[0]);
    } else {
        console.log('无文件上传');
        const plant = {
            name: formData.get('name'),
            type: formData.get('type'),
            location: formData.get('location'),
            waterFrequency: formData.get('waterFrequency'),
            lastWatered: formData.get('lastWatered'),
            notes: formData.get('notes'),
            image: null,
            status: '健康'
        };
        console.log('植物数据:', plant);
        
        if (addPlant(plant)) {
            alert('花卉添加成功！');
            form.reset();
        } else {
            alert('添加失败，请重试。');
        }
    }
}

// 绑定表单提交事件
try {
    const form = document.getElementById('plant-form');
    console.log('表单元素:', form);
    form.addEventListener('submit', handleFormSubmit);
    console.log('事件绑定成功');
} catch (error) {
    console.error('绑定事件时出错:', error);
}
